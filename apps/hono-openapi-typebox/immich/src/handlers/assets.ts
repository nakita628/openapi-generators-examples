import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AssetBulkDeleteDtoSchema,
  AssetBulkUpdateDtoSchema,
  AssetBulkUploadCheckDtoSchema,
  AssetBulkUploadCheckResponseDtoSchema,
  AssetCopyDtoSchema,
  AssetEditsCreateDtoSchema,
  AssetEditsResponseDtoSchema,
  AssetJobsDtoSchema,
  AssetMediaResponseDtoSchema,
  AssetMediaSizeSchema,
  AssetMetadataBulkDeleteDtoSchema,
  AssetMetadataBulkResponseDtoSchema,
  AssetMetadataBulkUpsertDtoSchema,
  AssetMetadataResponseDtoSchema,
  AssetMetadataUpsertDtoSchema,
  AssetMetadataUpsertItemDtoSchema,
  AssetOcrResponseDtoSchema,
  AssetResponseDtoSchema,
  AssetStatsResponseDtoSchema,
  AssetVisibilitySchema,
  UpdateAssetDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const assetsHandler = new Hono()
  .put(
    '/assets',
    describeRoute({
      description: 'Updates multiple assets at the same time.',
      operationId: 'updateAssets',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update assets',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetBulkUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    describeRoute({
      description: 'Uploads a new asset to the server.',
      operationId: 'uploadAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetMediaResponseDtoSchema)),
            },
          },
          description: 'Asset is a duplicate',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetMediaResponseDtoSchema)),
            },
          },
          description: 'Asset uploaded successfully',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upload asset',
      tags: ['Assets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-immich-checksum': Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          assetData: Type.String({ description: 'Asset file data' }),
          duration: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9007199254740991,
                () => 'must be <= 9007199254740991',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fileCreatedAt: Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
            description: 'File creation date',
            examples: ['2024-01-01T00:00:00.000Z'],
          }),
          fileModifiedAt: Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
            description: 'File modification date',
            examples: ['2024-01-01T00:00:00.000Z'],
          }),
          filename: Type.Optional(Type.String({ description: 'Filename' })),
          isFavorite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          livePhotoVideoId: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
              description: 'Live photo video ID',
            }),
          ),
          metadata: Type.Optional(
            Type.Array(AssetMetadataUpsertItemDtoSchema, { description: 'Asset metadata items' }),
          ),
          sidecarData: Type.Optional(Type.String({ description: 'Sidecar file data' })),
          visibility: Type.Optional(AssetVisibilitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets',
    describeRoute({
      description: 'Deletes multiple assets at the same time.',
      operationId: 'deleteAssets',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete assets',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetBulkDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/bulk-upload-check',
    describeRoute({
      description:
        'Determine which assets have already been uploaded to the server based on their SHA1 checksums.',
      operationId: 'checkBulkUpload',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetBulkUploadCheckResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Check bulk upload',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetBulkUploadCheckDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/copy',
    describeRoute({
      description: 'Copy asset information like albums, tags, etc. from one asset to another.',
      operationId: 'copyAsset',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Copy asset',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetCopyDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets/jobs',
    describeRoute({
      description: 'Run a specific job on a set of assets.',
      operationId: 'runAssetJobs',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Run an asset job',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetJobsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/metadata',
    describeRoute({
      description: 'Upsert metadata key-value pairs for multiple assets.',
      operationId: 'updateBulkAssetMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetMetadataBulkResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upsert asset metadata',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetMetadataBulkUpsertDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets/metadata',
    describeRoute({
      description: 'Delete metadata key-value pairs for multiple assets.',
      operationId: 'deleteBulkAssetMetadata',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete asset metadata',
      tags: ['Assets'],
    }),
    validator('json', toStandardSchemaV1(AssetMetadataBulkDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/statistics',
    describeRoute({
      description: 'Retrieve various statistics about the assets owned by the authenticated user.',
      operationId: 'getAssetStatistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetStatsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get asset statistics',
      tags: ['Assets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isFavorite: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          isTrashed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          visibility: Type.Optional(AssetVisibilitySchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id',
    describeRoute({
      description: 'Retrieve detailed information about a specific asset.',
      operationId: 'getAssetInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve an asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/:id',
    describeRoute({
      description: 'Update information of a specific asset.',
      operationId: 'updateAsset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update an asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAssetDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/edits',
    describeRoute({
      description:
        'Retrieve a series of edit actions (crop, rotate, mirror) associated with the specified asset.',
      operationId: 'getAssetEdits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetEditsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve edits for an existing asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/:id/edits',
    describeRoute({
      description: 'Apply a series of edit actions (crop, rotate, mirror) to the specified asset.',
      operationId: 'editAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetEditsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Apply edits to an existing asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssetEditsCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets/:id/edits',
    describeRoute({
      description:
        'Removes all edit actions (crop, rotate, mirror) associated with the specified asset.',
      operationId: 'removeAssetEdits',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove edits from an existing asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/metadata',
    describeRoute({
      description: 'Retrieve all metadata key-value pairs associated with the specified asset.',
      operationId: 'getAssetMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetMetadataResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get asset metadata',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/:id/metadata',
    describeRoute({
      description: 'Update or add metadata key-value pairs for the specified asset.',
      operationId: 'updateAssetMetadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetMetadataResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update asset metadata',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssetMetadataUpsertDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/metadata/:key',
    describeRoute({
      description:
        'Retrieve the value of a specific metadata key associated with the specified asset.',
      operationId: 'getAssetMetadataByKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AssetMetadataResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve asset metadata by key',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          key: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets/:id/metadata/:key',
    describeRoute({
      description: 'Delete a specific metadata key-value pair associated with the specified asset.',
      operationId: 'deleteAssetMetadata',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete asset metadata by key',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          key: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/ocr',
    describeRoute({
      description:
        'Retrieve all OCR (Optical Character Recognition) data associated with the specified asset.',
      operationId: 'getAssetOcr',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetOcrResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve asset OCR data',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/original',
    describeRoute({
      description: 'Downloads the original file of the specified asset.',
      operationId: 'downloadAsset',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download original asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          edited: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          key: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/thumbnail',
    describeRoute({
      description:
        'Retrieve the thumbnail image for the specified asset. Viewing the fullsize thumbnail might redirect to downloadAsset, which requires a different permission.',
      operationId: 'viewAsset',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'View asset thumbnail',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          edited: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          key: Type.Optional(Type.String()),
          size: Type.Optional(AssetMediaSizeSchema),
          slug: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/playback',
    describeRoute({
      description:
        'Streams the video file for the specified asset. This endpoint also supports byte range requests.',
      operationId: 'playAssetVideo',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Play asset video',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/stream/main.m3u8',
    describeRoute({
      description: 'Returns an HLS main playlist with all available variants for the asset.',
      operationId: 'getMainPlaylist',
      responses: {
        '200': {
          content: {
            'application/vnd.apple.mpegurl': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS main playlist',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/assets/:id/video/stream/:sessionId',
    describeRoute({
      description: 'Releases server resources for the streaming session.',
      operationId: 'endSession',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'End HLS streaming session',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          sessionId: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/playlist.m3u8',
    describeRoute({
      description: 'Returns an HLS media playlist for one variant of the streaming session.',
      operationId: 'getMediaPlaylist',
      responses: {
        '200': {
          content: {
            'application/vnd.apple.mpegurl': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS media playlist',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          sessionId: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          variantIndex: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-immich-hls-pos': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/:filename',
    describeRoute({
      description: 'Streams an HLS init segment (init.mp4) or media segment (seg_N.m4s).',
      operationId: 'getSegment',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS segment or init file',
      tags: ['Assets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          filename: Type.String({ pattern: '^(init\\.mp4|seg_\\d+\\.m4s)$' }),
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          sessionId: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
          variantIndex: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 9007199254740991,
              () => 'must be <= 9007199254740991',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ key: Type.Optional(Type.String()), slug: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-immich-hls-msn': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 9007199254740991,
                () => 'must be <= 9007199254740991',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
