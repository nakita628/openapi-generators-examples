import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('json', AssetBulkUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/assets',
    describeRoute({
      description: 'Uploads a new asset to the server.',
      operationId: 'uploadAsset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetMediaResponseDtoSchema) } },
          description: 'Asset is a duplicate',
        },
        '201': {
          content: { 'application/json': { schema: resolver(AssetMediaResponseDtoSchema) } },
          description: 'Asset uploaded successfully',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upload asset',
      tags: ['Assets'],
    }),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    validator('header', type({ 'x-immich-checksum?': 'string' })),
    validator(
      'form',
      type({
        assetData: type('File').describe('Asset file data'),
        'duration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991')
          .describe('Duration in milliseconds (for videos)'),
        fileCreatedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .describe('File creation date'),
        fileModifiedAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .describe('File modification date'),
        'filename?': type('string').describe('Filename'),
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Mark as favorite'),
        'livePhotoVideoId?': type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .describe('Live photo video ID'),
        'metadata?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AssetMetadataUpsertItemDtoSchema).array(),
          )
          .describe('Asset metadata items'),
        'sidecarData?': type('File').describe('Sidecar file data'),
        'visibility?': AssetVisibilitySchema,
      }),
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
    validator('json', AssetBulkDeleteDtoSchema),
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
            'application/json': { schema: resolver(AssetBulkUploadCheckResponseDtoSchema) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Check bulk upload',
      tags: ['Assets'],
    }),
    validator('json', AssetBulkUploadCheckDtoSchema),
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
    validator('json', AssetCopyDtoSchema),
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
    validator('json', AssetJobsDtoSchema),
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
              schema: resolver(type(AssetMetadataBulkResponseDtoSchema).array()),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Upsert asset metadata',
      tags: ['Assets'],
    }),
    validator('json', AssetMetadataBulkUpsertDtoSchema),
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
    validator('json', AssetMetadataBulkDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/statistics',
    describeRoute({
      description: 'Retrieve various statistics about the assets owned by the authenticated user.',
      operationId: 'getAssetStatistics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetStatsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get asset statistics',
      tags: ['Assets'],
    }),
    validator(
      'query',
      type({
        'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isTrashed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'visibility?': AssetVisibilitySchema,
      }),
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
          content: { 'application/json': { schema: resolver(AssetResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve an asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/assets/:id',
    describeRoute({
      description: 'Update information of a specific asset.',
      operationId: 'updateAsset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AssetResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update an asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', UpdateAssetDtoSchema),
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
          content: { 'application/json': { schema: resolver(AssetEditsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve edits for an existing asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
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
          content: { 'application/json': { schema: resolver(AssetEditsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Apply edits to an existing asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', AssetEditsCreateDtoSchema),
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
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
            'application/json': { schema: resolver(type(AssetMetadataResponseDtoSchema).array()) },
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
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
            'application/json': { schema: resolver(type(AssetMetadataResponseDtoSchema).array()) },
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('json', AssetMetadataUpsertDtoSchema),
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
          content: { 'application/json': { schema: resolver(AssetMetadataResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve asset metadata by key',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        key: 'string',
      }),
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        key: 'string',
      }),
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
            'application/json': { schema: resolver(type(AssetOcrResponseDtoSchema).array()) },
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Download original asset',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'query',
      type({
        'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'key?': 'string',
        'slug?': 'string',
      }),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'View asset thumbnail',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator(
      'query',
      type({
        'edited?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'key?': 'string',
        'size?': AssetMediaSizeSchema,
        'slug?': 'string',
      }),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Play asset video',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/stream/main.m3u8',
    describeRoute({
      description: 'Returns an HLS main playlist with all available variants for the asset.',
      operationId: 'getMainPlaylist',
      responses: {
        '200': {
          content: { 'application/vnd.apple.mpegurl': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS main playlist',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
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
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        sessionId: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/assets/:id/video/stream/:sessionId/:variantIndex/playlist.m3u8',
    describeRoute({
      description: 'Returns an HLS media playlist for one variant of the streaming session.',
      operationId: 'getMediaPlaylist',
      responses: {
        '200': {
          content: { 'application/vnd.apple.mpegurl': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS media playlist',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        sessionId: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        variantIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    validator(
      'header',
      type({
        'x-immich-hls-pos?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0'),
      }),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get HLS segment or init file',
      tags: ['Assets'],
    }),
    validator(
      'param',
      type({
        filename: type('string').and(/^(init\.mp4|seg_\d+\.m4s)$/),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        sessionId: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        variantIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      }),
    ),
    validator('query', type({ 'key?': 'string', 'slug?': 'string' })),
    validator(
      'header',
      type({
        'x-immich-hls-msn?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9007199254740991'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
