import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AssetSchema,
  AssetCreatedSchema,
  AssetTagHistogramResponseSchema,
  AssetUpdatedSchema,
  ChurnkeyAuthResponseSchema,
  CreateWorkflowRequestSchema,
  CreateWorkflowVersionRequestSchema,
  DeployToCloudErrorSchema,
  ErrorResponseSchema,
  FeedbackRequestSchema,
  FeedbackResponseSchema,
  ForkWorkflowRequestSchema,
  GetUserDataResponseFullSchema,
  GlobalSubgraphDataSchema,
  GlobalSubgraphInfoSchema,
  HistoryDetailResponseSchema,
  HistoryManageRequestSchema,
  HistoryResponseSchema,
  JobAssetsResponseSchema,
  JobCancelResponseSchema,
  JobDetailResponseSchema,
  JobStatusResponseSchema,
  JobsCancelRequestSchema,
  JobsCancelResponseSchema,
  JobsListResponseSchema,
  ListAssetsResponseSchema,
  ListTagsResponseSchema,
  ModelFileSchema,
  ModelFolderSchema,
  NodeInfoSchema,
  PromptErrorResponseSchema,
  PromptInfoSchema,
  PromptRequestSchema,
  PromptResponseSchema,
  PublishWorkflowAssetsRequestSchema,
  PublishedWorkflowDetailSchema,
  QueueInfoSchema,
  QueueManageRequestSchema,
  QueueManageResponseSchema,
  SystemStatsResponseSchema,
  TagsModificationResponseSchema,
  TaskResponseSchema,
  TasksListResponseSchema,
  UpdateWorkflowRequestSchema,
  UserDataResponseFullSchema,
  UserResponseSchema,
  WorkflowListResponseSchema,
  WorkflowPublishInfoSchema,
  WorkflowResponseSchema,
  WorkflowVersionContentResponseSchema,
  WorkflowVersionResponseSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/assets',
    describeRoute({
      description:
        'Retrieves a paginated list of assets belonging to the authenticated user.\nSupports filtering by tags, name, metadata, and sorting options.\n',
      operationId: 'listAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListAssetsResponseSchema)),
            },
          },
          description: 'Success - Assets returned',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List user assets',
      tags: ['file'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_any: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_none: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.Literals([
            'name',
            'created_at',
            'updated_at',
            'size',
            'last_access_time',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          hash: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets',
    describeRoute({
      description:
        'Creates a new asset from a direct file upload (multipart/form-data) with associated metadata.\n\nIf an asset with the same hash already exists, returns the existing asset.\n',
      operationId: 'createAsset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetCreatedSchema)) },
          },
          description:
            'Asset already existed for this user (deduplicated by content hash); the\nexisting asset is returned with created_new=false.\n',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetCreatedSchema)) },
          },
          description: 'Asset created successfully (created_new=true)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request (bad file, invalid content type, etc.)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '413': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File too large',
        },
        '415': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unsupported media type',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error (e.g., disallowed model_type tag)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new asset',
      tags: ['file'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'The asset file to upload' }),
          hash: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(blake3|sha256):[a-f0-9]{64}$/)).annotate({
              description: 'Content hash of the file.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional asset ID for idempotent creation. If provided and asset exists, returns existing asset.',
            }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MIME type of the asset (e.g., "image/png", "video/mp4")',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Display name for the asset' }),
          ),
          preview_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Optional preview asset ID. If not provided, images will use their own ID as preview.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON-encoded array of freeform tag strings, e.g. \'["models","checkpoint"]\'. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            }),
          ),
          user_metadata: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom JSON metadata as a string' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id',
    describeRoute({
      description: 'Retrieves detailed information about a specific asset',
      operationId: 'getAssetById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetSchema)) },
          },
          description: 'Asset details retrieved successfully',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Asset not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get asset details',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/assets/:id',
    describeRoute({
      description:
        "Updates an asset's metadata. At least one field must be provided.\nOnly name, mime_type, preview_id, and user_metadata can be updated.\nFor tag management, use POST (add) and DELETE (remove) /api/assets/{id}/tags.\n",
      operationId: 'updateAsset',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetUpdatedSchema)) },
          },
          description: 'Asset updated successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Invalid request — no fields provided, or `preview_id` is the zero UUID\n(`INVALID_PREVIEW_ID`).\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Asset not found — returned both when the asset being updated does\nnot exist and when `preview_id` does not reference an asset\naccessible to the caller.\n',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update asset metadata',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            mime_type: Schema.optionalKey(
              Schema.String.annotate({ description: 'Updated MIME type of the asset' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'New display name for the asset' }),
            ),
            preview_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Updated preview asset ID',
              }),
            ),
            user_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({ description: 'Updated custom metadata' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id',
    describeRoute({
      description: 'Deletes the asset record.',
      operationId: 'deleteAsset',
      responses: {
        '204': { description: 'Asset record deleted successfully' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Asset not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Asset cannot be deleted because it is referenced by another resource, e.g. a workflow version (error code: ASSET_IN_USE)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Delete asset',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:id/content',
    describeRoute({
      description:
        'Returns the binary content of an asset by ID.\n\nThe contract is the same across runtimes — "GET this path and you\nreceive the asset\'s bytes" — but the mechanism differs:\n- **Local ComfyUI** streams the bytes directly (`200`,\n  `application/octet-stream`).\n- **Cloud** does not proxy large files; it responds `302` with a\n  `Location` redirect to a short-lived signed storage URL. Clients that\n  follow redirects (browsers, `fetch`/XHR, `<img>`/`<video>`) receive\n  the bytes transparently.\n\nPrefer this over the filename-addressed `/api/view` when you have an\nasset ID.\n',
      operationId: 'getAssetContent',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Asset content stream (local runtime streams the bytes directly)',
        },
        '302': {
          description: 'Redirect to a signed storage URL (cloud runtime)',
          headers: {
            'Cache-Control': {
              description: 'Private caching directive scoped to the signed URL lifetime',
              schema: { type: 'string' },
            },
            Location: {
              description: 'Short-lived signed URL to the asset content in storage',
              schema: { type: 'string' },
            },
            Vary: {
              description:
                'Partitions any cached redirect by auth credentials so a private redirect is not reused across users',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Asset not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
      summary: 'Get asset content',
      tags: ['file'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disposition: Schema.Literals(['inline', 'attachment']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('attachment')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/:id/tags',
    describeRoute({
      description: 'Adds one or more tags to an existing asset',
      operationId: 'addAssetTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagsModificationResponseSchema)),
            },
          },
          description: 'Tags added successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Asset not found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error (e.g., reserved tag)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Add tags to asset',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to add to the asset' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:id/tags',
    describeRoute({
      description: 'Removes one or more tags from an existing asset',
      operationId: 'removeAssetTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagsModificationResponseSchema)),
            },
          },
          description: 'Tags removed successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Asset not found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error (e.g., reserved tag)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Remove tags from asset',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to remove from the asset' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/from-hash',
    describeRoute({
      description:
        "Creates a new asset reference using an existing asset's hash.\nThis avoids re-uploading the file content when the asset already exists in storage.\nThe user can provide their own metadata and tags for the reference.\n",
      operationId: 'createAssetFromHash',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetCreatedSchema)) },
          },
          description:
            'Asset reference already existed for this user (deduplicated by content\nhash); the existing asset is returned with created_new=false.\n',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetCreatedSchema)) },
          },
          description: 'Asset reference created successfully (created_new=true)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request (bad hash format, invalid tags, etc.)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Source asset with given hash not found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error (e.g., disallowed model_type tag)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create asset reference from existing hash',
      tags: ['file'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            description: 'Blake3 content hash of the existing asset (blake3: prefix)',
          }),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MIME type of the asset (e.g., "image/png", "video/mp4")',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name for the asset reference (optional)',
            }),
          ),
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            }),
          user_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Custom metadata for this asset reference' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/assets/hash/:hash',
    describeRoute({
      description:
        "Checks if an asset exists in the system by its blake3 hash.\nReturns 200 if the asset exists, 404 if it doesn't.\n",
      operationId: 'checkAssetByHash',
      responses: {
        '200': { description: 'Asset exists' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid hash format',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': { description: 'Asset not found' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Check if asset exists by hash',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            jsonSchemaExamples: [
              'blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/prune',
    describeRoute({
      description:
        'Starts a background job that removes asset entries whose underlying content no longer exists on disk.',
      operationId: 'pruneAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    marked: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of assets marked as missing',
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Prune result',
        },
      },
      summary: 'Mark assets whose backing files no longer exist on disk',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/seed',
    describeRoute({
      description:
        'Starts a background job that scans configured directories and registers assets not yet in the asset database.',
      operationId: 'seedAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Seed started',
        },
      },
      summary: 'Trigger asset scan/seed from filesystem',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roots: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Root folder paths to scan (if omitted, scans all)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/assets/seed/cancel',
    describeRoute({
      description: 'Requests cancellation of the currently-running asset seed job.',
      operationId: 'cancelAssetSeed',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Scan cancelled',
        },
      },
      summary: 'Cancel an in-progress asset scan',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/seed/status',
    describeRoute({
      description: 'Returns progress/status of the most recent asset seed job.',
      operationId: 'getAssetSeedStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Unknown.annotate({
                    description: 'Scan progress details (files scanned, total, status, etc.)',
                  }),
                ),
              ),
            },
          },
          description: 'Scan progress',
        },
      },
      summary: 'Get asset scan progress',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/tags/refine',
    describeRoute({
      description:
        'Returns a histogram of tags appearing on assets matching the given filters.\nUseful for refining asset searches by showing available tags and their counts.\nOnly returns tags with non-zero counts (tags that exist on matching assets).\n',
      operationId: 'getAssetTagHistogram',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AssetTagHistogramResponseSchema)),
            },
          },
          description: 'Success - Tag histogram returned',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get tag histogram for filtered assets',
      tags: ['file'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_all: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_any: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags_none: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/billing/churnkey/auth',
    describeRoute({
      description:
        'Returns the Stripe customer identifier and a server-signed\nHMAC-SHA256 of the customer ID, used to launch the Churnkey-hosted\ncancellation flow embed.\n',
      operationId: 'getChurnkeyAuth',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChurnkeyAuthResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workspace has no Stripe customer (never subscribed)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Churnkey is not configured on the server',
        },
      },
      security: [{ BearerAuth: [] }],
      summary: 'Get Churnkey HMAC auth credentials',
      tags: ['billing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/default_workflow',
    describeRoute({
      description: 'Returns the workflow the frontend loads when no other workflow is open.',
      operationId: 'getDefaultWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
          description: 'Default workflow JSON',
        },
      },
      security: [],
      summary: 'Get the default workflow',
      tags: ['workflow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/deploy/bundle',
    describeRoute({
      description:
        "On explicit user action, collects this installation's snapshot (comfyui-desktop-2-snapshot) and installed model list, sends them with the optional workflow and name to comfy-builder's POST /v1/import-bundles, and returns the Create a Build wizard link that opens it. The caller's credential is forwarded verbatim and never stored; exactly one of a Bearer Authorization header or an X-API-Key header must be sent. Never available under --offline.",
      operationId: 'createDeployBundle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    bundle_id: Schema.String.check(Schema.isUUID()),
                    expires_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'When the bundle stops being readable (24 hours after creation).',
                    }),
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({
                      description:
                        'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
                    }),
                    workspace_id: Schema.String.annotate({
                      description: "The workspace the bundle belongs to (the credential's).",
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Bundle stored on comfy-builder',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            'Rejected before upload: `multiple_credentials` (both headers sent), `invalid_api_key_format` (X-API-Key is not comfyui- followed by 64 hex characters) or `invalid_body` (not a JSON object, or a bad workflow or name).',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            '`missing_credentials` (no credential sent) or `unauthorized` (the builder refused the credential).',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            '`offline` (the server runs with --offline) or `unauthorized` (the builder refused the credential).',
        },
        '413': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description: "The bundle exceeds the builder's size cap (`too_large`).",
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            "The user already holds the builder's limit of unexpired bundles in this workspace (`too_many_bundles`); clears as older bundles expire.",
        },
        '502': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            '`builder_rejected` (the builder refused the bundle as invalid; `message` carries its reason, at most 500 characters) or `builder_unavailable` (the builder could not be reached or answered unexpectedly).',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description:
            'The builder is busy (`builder_busy`); retry after Retry-After seconds when present.',
          headers: {
            'Retry-After': {
              description: 'Seconds to wait, when the builder sent one.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { ApiKeyAuth: [] }],
      summary: 'Upload this installation to Cloud as an import bundle',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'Optional label for the bundle.' }),
          ),
          workflow: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The workflow open in ComfyUI, sent as is.',
            }),
          ),
        }).annotate({ description: 'A JSON object; `{}` is valid. Null members count as absent.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/deploy/summary',
    describeRoute({
      description:
        'Counts the custom nodes and model files this local installation would send in an import bundle, so the UI can describe the upload before the user confirms it. Local reads only; makes no network request.',
      operationId: 'getDeploySummary',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    custom_nodes: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Custom node packages found in the custom_nodes folders',
                    }),
                    models: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Model files found across the model folders',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Counts of what the bundle would include',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeployToCloudErrorSchema)),
            },
          },
          description: 'The server runs with --offline (error `offline`)',
        },
      },
      security: [],
      summary: 'Count what a Deploy to Cloud bundle would carry',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddings',
    describeRoute({
      description: 'Returns the list of text-encoder embeddings available on disk.',
      operationId: 'getEmbeddings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Embedding names',
        },
      },
      summary: 'List available embedding names',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/experiment/models',
    describeRoute({
      description:
        "Returns a list of model folders available in the system.\nThis is an experimental endpoint that replaces the legacy /models endpoint.\nEach folder's name is the identifier to pass to /api/experiment/models/{folder}.\nThe folder vocabulary is resolved per request from the caller's identity: where the\nmodel_type migration is active for that caller the names are model_type folder_names\n(e.g. `ultralytics_bbox`), and a folder with no folder_name mapping is returned by its\ndirectory path. An authenticated response can therefore differ from an anonymous one.\n",
      operationId: 'getModelFolders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ModelFolderSchema))),
            },
          },
          description: 'Success - List of model folders',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, {}],
      summary: 'Get available model folders',
      tags: ['file'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/experiment/models/:folder',
    describeRoute({
      description:
        "Returns a list of models available in the specified folder.\nThis is an experimental endpoint that provides enhanced model information.\nAccepted folder identifiers are those returned by /api/experiment/models for the same\ncaller. That vocabulary is request-scoped, so list folders and fetch a folder's models\nwith the same credentials — a name obtained anonymously may not resolve when\nauthenticated, and vice versa.\n",
      operationId: 'getModelsInFolder',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ModelFileSchema))),
            },
          },
          description: 'Success - List of models in the folder',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Folder not found or no models in folder',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, {}],
      summary: 'Get models in a specific folder',
      tags: ['file'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.String.annotate({ jsonSchemaExamples: ['checkpoints'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/extensions',
    describeRoute({
      description:
        'Returns the list of custom node web extension JS files available for\nloading by the ComfyUI frontend. Paths are relative to the web root\n(e.g. `/extensions/VHS.core.js`).\n',
      operationId: 'getExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.String).annotate({
                    description: 'URL paths (relative to web root) of available extension JS files',
                  }),
                ),
              ),
            },
          },
          description: 'JSON array of extension file paths',
        },
      },
      security: [],
      summary: 'List custom node JS extensions',
      tags: ['node'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/features',
    describeRoute({
      description: "Returns the server's feature capabilities",
      operationId: 'getFeatures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    agent: Schema.optionalKey(
                      Schema.Struct({
                        reason: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
                          }),
                        ),
                        state: Schema.Literals(['starting', 'ready', 'failed']),
                      }).annotate({
                        description:
                          'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
                      }),
                    ),
                    deploy_to_cloud: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
                      }),
                    ),
                    free_tier_balance: Schema.optionalKey(
                      Schema.Struct({
                        allowance: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Total free jobs granted for the current period',
                        }),
                        remaining: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Free jobs remaining (allowance - used, floored at 0)',
                        }),
                        used: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Free jobs consumed so far',
                        }),
                      }).annotate({
                        description:
                          'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
                      }),
                    ),
                    max_upload_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum upload size in bytes',
                      }),
                    ),
                    server_boot_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
                      }),
                    ),
                    supports_preview_metadata: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the server supports preview metadata',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'Cache-Control': {
              description:
                'Short-lived private cache to deduplicate rapid-fire calls from the frontend',
              schema: { type: 'string' },
            },
            Vary: {
              description:
                'Cache key includes auth headers so anonymous and authenticated responses are stored separately',
              schema: { type: 'string' },
            },
          },
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }, {}],
      summary: 'Get server feature flags',
      tags: ['node'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/feedback',
    describeRoute({
      description: 'Submit feedback about the ComfyUI service',
      operationId: 'submitFeedback',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeedbackResponseSchema)),
            },
          },
          description: 'Feedback submitted successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Submit user feedback',
      tags: ['feedback'],
    }),
    validator('json', Schema.toStandardSchemaV1(FeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/files/mask-layers',
    describeRoute({
      description:
        'Given a mask file (any of the 4 layers), returns all related mask layer files.\nThis is used by the mask editor to load the paint, mask, and painted layers\nwhen reopening a previously edited mask.\n',
      operationId: 'getMaskLayers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    mask: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Filename of the mask layer',
                      }),
                    ),
                    paint: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Filename of the paint strokes layer',
                      }),
                    ),
                    painted: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Filename of the painted image layer',
                      }),
                    ),
                    painted_masked: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Filename of the final composite layer',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success - Related mask layers returned',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File not found or not a mask file',
        },
      },
      summary: 'Get related mask layer files',
      tags: ['file'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['abc123def456.png'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/free',
    describeRoute({
      description: 'Frees GPU memory by unloading models and/or freeing the resident model cache.',
      operationId: 'freeMemory',
      responses: { '200': { description: 'Memory freed' } },
      summary: 'Free GPU memory and/or unload models',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          free_memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Run garbage collection and free cached memory',
            }),
          ),
          unload_models: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Unload all models from VRAM/RAM' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/global_subgraphs',
    describeRoute({
      description:
        'Returns a list of globally available subgraph blueprints.\nThese are pre-built workflow components that can be used as nodes.\nThe data field contains a promise that resolves to the full subgraph JSON.\n',
      operationId: 'getGlobalSubgraphs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, GlobalSubgraphInfoSchema)),
              ),
            },
          },
          description: 'Success - Map of subgraph IDs to their metadata',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [],
      summary: 'Get available subgraph blueprints',
      tags: ['workflow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/global_subgraphs/:id',
    describeRoute({
      description: 'Returns the full data for a specific subgraph blueprint by ID',
      operationId: 'getGlobalSubgraph',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GlobalSubgraphDataSchema)),
            },
          },
          description: 'Success - Full subgraph data',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Subgraph not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [],
      summary: 'Get a specific subgraph blueprint',
      tags: ['workflow'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/history',
    describeRoute({
      deprecated: true,
      description:
        '**Deprecated.** Superseded by the job-management endpoints under\n`/api/jobs`. Planned for removal no earlier than a future major\nrelease; sunset timeline TBD.\n\nClear all history for the authenticated user or delete specific job IDs.\nSupports clearing all history or deleting specific job IDs.\n',
      operationId: 'manageHistory',
      responses: {
        '200': { description: 'Success - History management operation completed' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Manage execution history',
      tags: ['workflow'],
    }),
    validator('json', Schema.toStandardSchemaV1(HistoryManageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2',
    describeRoute({
      deprecated: true,
      description:
        '**Deprecated.** Superseded by `GET /api/jobs`, which returns the same\nexecution records in a paginated, filterable format. Planned for removal\nno earlier than a future major release; sunset timeline TBD.\n\nRetrieve execution history for the authenticated user with pagination support.\nReturns a lightweight history format with filtered prompt data (workflow removed from extra_pnginfo).\n',
      operationId: 'getHistory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HistoryResponseSchema)),
            },
          },
          description: 'Success - Execution history retrieved',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get execution history (v2)',
      tags: ['workflow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_items: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/history_v2/:prompt_id',
    describeRoute({
      deprecated: true,
      description:
        '**Deprecated.** Superseded by `GET /api/jobs/{job_id}`, which returns\nthe same execution record. Planned for removal no earlier than a future\nmajor release; sunset timeline TBD.\n\nRetrieve detailed execution history for a specific prompt ID.\nReturns full history data including complete prompt information.\n',
      operationId: 'getHistoryForPrompt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HistoryDetailResponseSchema)),
            },
          },
          description: 'Success - History for prompt retrieved',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Prompt not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get history for specific prompt',
      tags: ['workflow'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/i18n',
    describeRoute({
      description: 'Returns translation file URLs contributed by custom nodes, keyed by locale.',
      operationId: 'getI18n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Unknown.annotate({
                    description: 'Nested map of locale to translation key-value pairs',
                  }),
                ),
              ),
            },
          },
          description: 'Translation map',
        },
      },
      summary: 'Get internationalisation translation strings',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/interrupt',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/{job_id}/cancel for a single job, or\nPOST /api/jobs/cancel to cancel jobs by ID.\n\nCancels the first active job for the authenticated user (the currently\nrunning job if there is one, otherwise the next pending job). Takes no\nbody and cannot target a specific job — use the jobs-namespace endpoints\nfor that.\n',
      operationId: 'interruptJob',
      responses: {
        '200': { description: 'Success - first active job cancelled, or no active job found' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Interrupt the first active job',
      tags: ['queue'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/job/:job_id/status',
    describeRoute({
      deprecated: true,
      description:
        '**Deprecated.** Superseded by `GET /api/jobs/{job_id}` (plural path).\nClients should migrate; the endpoint is retained for backward\ncompatibility but will be removed in a future release.\n',
      operationId: 'getJobStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobStatusResponseSchema)),
            },
          },
          description: 'Success - Job status returned',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden - job belongs to another user',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Job not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get job status (deprecated)',
      tags: ['job'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    describeRoute({
      description:
        'Retrieve a paginated list of jobs for the authenticated user.\nReturns lightweight job data optimized for list views.\nWorkflow and full outputs are excluded to reduce payload size.\n',
      operationId: 'listJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobsListResponseSchema)),
            },
          },
          description: 'Success - Jobs retrieved',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request (e.g. malformed pagination cursor).',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List jobs with pagination and filtering',
      tags: ['workflow'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          workflow_id: Schema.optionalKey(Schema.String),
          output_type: Schema.optionalKey(Schema.Literals(['image', 'video', 'audio', '3d'])),
          sort_by: Schema.Literals(['create_time', 'execution_time']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('create_time')),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          after: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id',
    describeRoute({
      description:
        'Retrieve complete details for a specific job including workflow and outputs.\nUsed for detail views, workflow re-execution, and debugging.\n',
      operationId: 'getJobDetail',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobDetailResponseSchema)),
            },
          },
          description: 'Success - Job details retrieved',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden - Job does not belong to user',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Job not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get full job details',
      tags: ['workflow'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          short_link: Schema.optionalKey(Schema.Literals(['ephemeral_tool_chain', 'default'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:job_id/assets',
    describeRoute({
      description:
        "Retrieve a paginated list of the assets produced by a specific job,\nenriched with the per-output node context (`node_id`, `output_key`,\n`output_index`) correlated from the job's execution outputs by content\nhash. Unlike `GET /api/assets?job_ids={id}`, this endpoint is scoped to a\nsingle job and carries node-level placement, making it suited to job\noutput views rather than the general asset browser. Returns an empty\n`assets` array for jobs that produced no assets.\n",
      operationId: 'getJobAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobAssetsResponseSchema)),
            },
          },
          description: 'Success - Job assets returned',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Job not found or does not belong to the user',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: "List a job's output assets",
      tags: ['workflow'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:job_id/cancel',
    describeRoute({
      description:
        'Cancel a specific job for the authenticated user.\n\nIdempotent: a job that is already in a terminal state (completed, failed,\ncancelled) or already cancelling is treated as a successful no-op and\nreturns 200. Only truly missing or cross-user jobs return 404.\n',
      operationId: 'cancelJob',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobCancelResponseSchema)),
            },
          },
          description: 'Success - Cancel request accepted (or job was already terminal)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Bad Request - job_id is not a valid UUID (emitted by request validation before the handler runs)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Job not found for this user',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error - cancellation failed',
        },
      },
      summary: 'Cancel a job',
      tags: ['workflow'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/cancel',
    describeRoute({
      description:
        'Cancel one or more jobs for the authenticated user in a single request.\n\nState-agnostic: cancels both pending and running jobs (both transition to\nthe cancelled state via the same mechanism as the single-job endpoint).\n\nIdempotent per job: a job already in a terminal or cancelling state is a\nno-op and simply will not appear in the returned `cancelled` list.\n\nFail-fast on unknown IDs: if any provided job ID does not exist for this\nuser, the request returns 404 and no jobs are cancelled. This surfaces\nbad IDs to the caller rather than silently dropping them.\n\nThis is the canonical batch-cancel endpoint. The delete operation on\nPOST /api/queue is deprecated in favour of this.\n',
      operationId: 'cancelJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(JobsCancelResponseSchema)),
            },
          },
          description: 'Success - cancel requests dispatched (or jobs were already terminal)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Bad Request - job_ids is missing, empty, exceeds the maximum count, or contains an invalid UUID',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'One or more job IDs not found for this user (no jobs cancelled)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error - cancellation failed',
        },
      },
      summary: 'Cancel multiple jobs',
      tags: ['workflow'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobsCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/node_replacements',
    describeRoute({
      description:
        'Returns mappings of unsupported node class names to their cloud-installed replacements.\nUsed by the frontend to offer "Quick Fix" when a workflow contains missing nodes.\n',
      operationId: 'getNodeReplacements',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
          description: 'Success - Node replacement mappings',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [],
      summary: 'Get node replacement mappings',
      tags: ['node'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/object_info',
    describeRoute({
      description: 'Returns information about all available nodes',
      operationId: 'getNodeInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, NodeInfoSchema)),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all node information',
      tags: ['node'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/prompt',
    describeRoute({
      description: 'Returns information about the current prompt in the execution queue',
      operationId: 'getPromptInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PromptInfoSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get information about current prompt execution',
      tags: ['workflow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/prompt',
    describeRoute({
      description:
        'Submit a workflow to be executed by the backend.\nThe workflow is a JSON object describing the nodes and their connections.\n',
      operationId: 'executePrompt',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptResponseSchema)),
            },
          },
          description: 'Success - Prompt accepted',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description: 'Invalid prompt',
        },
        '402': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description: 'Payment required - Insufficient credits',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description:
            'Workspace governance policy blocks one or more partner providers (error.type PARTNER_NODE_DISABLED; error.class_types lists the offending nodes, error.providers the disabled providers)',
        },
        '413': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description: 'Workflow JSON too large',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description:
            "Retryable backpressure. Two distinct causes, disambiguated by the body's `error.type`, NOT by parsing `error.message`: `PAYMENT_REQUIRED` / `FREE_TIER_UNAVAILABLE` / `FREE_TIER_EXHAUSTED` / `PARTNER_NODE_PAYMENT_REQUIRED` (a billing gate - retrying without paying never succeeds), or `QUEUE_LIMIT` (this workspace's bounded job queue is full - retrying after some queued jobs complete will succeed).",
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PromptErrorResponseSchema)),
            },
          },
          description: 'Service unavailable',
        },
      },
      summary: 'Submit a workflow for execution',
      tags: ['workflow'],
    }),
    validator('json', Schema.toStandardSchemaV1(PromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/queue',
    describeRoute({
      description: 'Returns information about running and pending items in the queue',
      operationId: 'getQueueInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QueueInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
      },
      summary: 'Get queue information',
      tags: ['queue'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/queue',
    describeRoute({
      deprecated: true,
      description:
        'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/cancel for cancelling jobs by ID, and\nPOST /api/jobs/{job_id}/cancel for a single job.\n\nCancel specific jobs by ID (the `delete` field) or clear all pending\njobs in the queue (the `clear` field). Despite the `delete` naming, this\ndoes not delete anything — listed jobs transition to the cancelled state,\nand `delete` cancels both pending and running jobs (not pending-only as\npreviously documented). Job-by-ID cancellation is superseded by\nPOST /api/jobs/cancel; `clear` has no jobs-namespace replacement yet.\n',
      operationId: 'manageQueue',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueueManageResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Manage queue operations',
      tags: ['queue'],
    }),
    validator('json', Schema.toStandardSchemaV1(QueueManageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings',
    describeRoute({
      description: 'Returns all settings for the authenticated user',
      operationId: 'getAllSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Unknown.annotate({ description: 'User settings as key-value pairs' }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Get all user settings',
      tags: ['settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings',
    describeRoute({
      description: 'Update multiple settings (merge with existing)',
      operationId: 'updateMultipleSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Unknown.annotate({ description: 'Updated user settings' }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Update multiple settings',
      tags: ['settings'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Settings to update as key-value pairs' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/settings/:id',
    describeRoute({
      description: 'Returns a specific setting value by its id',
      operationId: 'getSettingById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The setting value' }),
                    ),
                  }).annotate({ description: 'Setting value response' }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Setting not found',
        },
      },
      summary: 'Get a specific setting by id',
      tags: ['settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/settings/:id',
    describeRoute({
      description: 'Update a specific setting by its id',
      operationId: 'updateSettingById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.Unknown.annotate({ description: 'The updated setting value' }),
                    ),
                  }).annotate({ description: 'Updated setting value response' }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Update a specific setting by id',
      tags: ['settings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'New value for the setting' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system_stats',
    describeRoute({
      description:
        'Returns system statistics including ComfyUI version, device info, and system resources',
      operationId: 'getSystemStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SystemStatsResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      security: [],
      summary: 'Get system statistics',
      tags: ['system'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tags',
    describeRoute({
      description:
        'Retrieves a list of all tags used across assets.\nIncludes usage counts and filtering options.\n',
      operationId: 'listTags',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListTagsResponseSchema)),
            },
          },
          description: 'Tags retrieved successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List all tags',
      tags: ['file'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          order: Schema.Literals(['count_desc', 'name_asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count_desc')),
          ),
          include_zero: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          include_public: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    describeRoute({
      description:
        'Retrieve a paginated list of background tasks for the authenticated user.\nSupports filtering by task type, status, and creation time.\n',
      operationId: 'listTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TasksListResponseSchema)),
            },
          },
          description: 'Success - Tasks retrieved',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error - Invalid filter values',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List background tasks',
      tags: ['task'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_name: Schema.optionalKey(Schema.String),
          idempotency_key: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:task_id',
    describeRoute({
      description: 'Retrieve full details for a specific background task.\n',
      operationId: 'getTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskResponseSchema)) },
          },
          description: 'Success - Task details retrieved',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized - Authentication required',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Task not found (also returned for ownership failures to avoid leaking task existence)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get task details',
      tags: ['task'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/image',
    describeRoute({
      description:
        'Upload an image file to cloud storage.\n\nImage limits:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
      operationId: 'uploadImage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Filename of the uploaded image' }),
                    ),
                    subfolder: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Subfolder path where image was saved',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Image uploaded successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload an image file',
      tags: ['file'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({ description: 'The image file to upload' }),
          overwrite: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether to overwrite existing file (true/false)',
            }),
          ),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional subfolder path' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Upload type (defaults to "output")' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/mask',
    describeRoute({
      description:
        'Upload a mask image to be applied to an existing image.\n\nImage limits apply to both the uploaded mask and the referenced\noriginal image:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
      operationId: 'uploadMask',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Filename of the uploaded mask' }),
                    ),
                    subfolder: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Subfolder path where mask was saved',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Mask uploaded successfully',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Upload a mask image',
      tags: ['file'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          image: Schema.instanceOf(File).annotate({ description: 'The mask image file to upload' }),
          original_ref: Schema.String.annotate({
            description: 'JSON string containing reference to the original image',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user',
    describeRoute({
      description: 'Returns information about the currently authenticated user',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserResponseSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'Get current user information',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata',
    describeRoute({
      description:
        'Returns a list of user data files in the specified directory, optionally recursively and with full metadata.',
      operationId: 'getUserdata',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetUserDataResponseFullSchema)),
            },
          },
          description: 'A list of user data files.',
        },
        '400': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad request (e.g., invalid filename).',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized.',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'File not found or invalid path.',
        },
        '500': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'General error',
        },
      },
      summary: 'List user data files',
      tags: ['user'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dir: Schema.optionalKey(Schema.String),
          recurse: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          split: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          full_info: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file',
    describeRoute({
      description: 'Returns the requested user data file if it exists.',
      operationId: 'getUserdataFile',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Successfully retrieved the file.',
        },
        '400': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Bad request (e.g., invalid filename).',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized.',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'File not found or invalid path.',
        },
        '500': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'General error',
        },
      },
      summary: 'Get user data file',
      tags: ['user'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file',
    describeRoute({
      description:
        "Upload a file to a user's data directory. Optional query parameters allow\ncontrol over overwrite behavior and response detail.\n",
      operationId: 'postUserdataFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserDataResponseFullSchema)),
            },
          },
          description: 'File uploaded successfully.',
        },
        '400': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: "Missing or invalid 'file' parameter.",
        },
        '401': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized.',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'The requested path is not allowed.',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'File already exists and overwrite is set to false.',
        },
        '500': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'General error',
        },
      },
      summary: 'Upload or update a user data file',
      tags: ['user'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
          full_info: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/userdata/:file',
    describeRoute({
      description:
        "Delete a user data file from the database. The file parameter should be\nthe relative path within the user's data directory.\n",
      operationId: 'deleteUserdataFile',
      responses: {
        '204': { description: 'File deleted successfully (No Content).' },
        '401': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized.',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'File not found.',
        },
        '500': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Internal server error.',
        },
      },
      summary: 'Delete a user data file',
      tags: ['user'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/move/:dest',
    describeRoute({
      description:
        "Move or rename a file within a user's data directory, with options for\ncontrolling overwrite behavior and response format.\n",
      operationId: 'moveUserdataFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserDataResponseFullSchema)),
            },
          },
          description: 'File moved successfully.',
        },
        '400': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Missing or invalid parameters.',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Unauthorized.',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Source file not found.',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Destination file already exists and overwrite is set to false.',
        },
        '500': {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'General error',
        },
      },
      summary: 'Move or rename a user data file',
      tags: ['user'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String, dest: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('true')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/userdata/:file/publish',
    describeRoute({
      description:
        'Returns the publish status and share info for a workflow identified by its userdata path.',
      operationId: 'getUserdataFilePublish',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowPublishInfoSchema)),
            },
          },
          description: 'Publish info (publish_time is null if never published)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get publish info for a workflow file',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/userdata/:file/publish',
    describeRoute({
      description:
        'Creates a new published_workflow record from the latest version and snapshots the provided assets.',
      operationId: 'postUserdataFilePublish',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowPublishInfoSchema)),
            },
          },
          description: 'Workflow published',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad request',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Publish a workflow file',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PublishWorkflowAssetsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    describeRoute({
      description:
        'ComfyUI legacy users endpoint. Returns information about how user\ndata is stored. In cloud this is always server-managed, so callers\nreceive a constant response indicating server-side storage.\n',
      operationId: 'getUsersInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    migrated: Schema.Boolean.annotate({
                      description: 'Whether user data has been migrated (always true in cloud)',
                    }),
                    storage: Schema.String.annotate({
                      description: 'Where user data is stored (always "server" in cloud)',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Userdata storage information',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      summary: 'ComfyUI userdata storage info',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/vhs/queryvideo',
    describeRoute({
      description:
        'VHS custom node endpoint that returns metadata about a video file\n(frame count, fps, resolution, duration). Currently returns default\nplaceholder values; real ffprobe integration is a follow-up.\n',
      operationId: 'getVhsQueryVideo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    source: Schema.Struct({
                      duration: Schema.Number.annotate({ description: 'Duration in seconds' }),
                      fps: Schema.Number.annotate({ description: 'Frames per second' }),
                      frames: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total frame count',
                      }),
                      size: Schema.Array(Schema.Number.check(Schema.isInt()))
                        .check(Schema.isBetweenLength(2, 2))
                        .annotate({ description: '[width, height] in pixels' }),
                    }).annotate({ description: 'Source video metadata' }),
                  }),
                ),
              ),
            },
          },
          description: 'Video metadata',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Missing required query parameter. Produced by the oapi-codegen\nwrapper via echo.NewHTTPError; the custom Echo HTTPErrorHandler\nnormalizes it to the standard ErrorResponse {code, message} shape\n(BE-1178).\n',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
      summary: 'Query VHS video metadata',
      tags: ['file'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/view',
    describeRoute({
      description:
        "Retrieve and view a file from the ComfyUI file system.\nThis endpoint is typically used to view generated images or other output files.\nCookie auth is allowed on this endpoint because it's used by img/video tags in browsers.\n",
      operationId: 'viewFile',
      responses: {
        '200': {
          content: {
            'image/jpeg': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({
                    description: 'Resized JPEG thumbnail (returned when res parameter is used)',
                  }),
                ),
              ),
            },
            'image/png': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.instanceOf(File).annotate({
                    description: 'Processed PNG image with extracted channel',
                  }),
                ),
              ),
            },
          },
          description:
            'Success - File content returned (used when channel or res parameter is present)',
        },
        '302': {
          description: 'Redirect to GCS signed URL',
          headers: {
            'Cache-Control': {
              description: 'Cache directive for the redirect response',
              schema: { type: 'string' },
            },
            Location: {
              description: 'Signed URL to access the file in GCS',
              schema: { type: 'string' },
            },
            Vary: {
              description: 'Headers that affect response caching',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Invalid request parameters',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'File not found or unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      security: [{ ApiKeyAuth: [] }, { BearerAuth: [] }, { CookieAuth: [] }],
      summary: 'View a file',
      tags: ['file'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['ComfyUI_00004_.png'] }),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tests/foo/bar'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['output'] })),
          fullpath: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          frame_rate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          workflow: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1234567890] }),
          ),
          channel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rgb'] })),
          res: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(64),
                Schema.isLessThanOrEqualTo(1024),
              )
              .annotate({ jsonSchemaExamples: [256] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflow_templates',
    describeRoute({
      description: 'Returns available workflow templates',
      operationId: 'getWorkflowTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({}).annotate({
                    description: 'Empty object for workflow templates',
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      security: [],
      summary: 'Get available workflow templates',
      tags: ['workflow'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows',
    describeRoute({
      description:
        'Returns a paginated list of workflows for the authenticated user in the current workspace.',
      operationId: 'listWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowListResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'List workflows',
      tags: ['workflows'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          name: Schema.optionalKey(Schema.String),
          default_view: Schema.optionalKey(Schema.Literals(['workflow', 'app'])),
          sort: Schema.Literals(['create_time', 'update_time', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('create_time')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows',
    describeRoute({
      description: 'Creates a new workflow with its first version.',
      operationId: 'createWorkflow',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowResponseSchema)),
            },
          },
          description: 'Workflow created successfully',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new workflow',
      tags: ['workflows'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id',
    describeRoute({
      description: 'Retrieves workflow metadata by ID.',
      operationId: 'getWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get workflow',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/workflows/:workflow_id',
    describeRoute({
      description: 'Soft-deletes a workflow.',
      operationId: 'deleteWorkflow',
      responses: {
        '204': { description: 'Workflow deleted successfully' },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Delete workflow',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/workflows/:workflow_id',
    describeRoute({
      description: 'Updates mutable workflow metadata (name, description, default_view).',
      operationId: 'updateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Update workflow metadata',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/:workflow_id/content',
    describeRoute({
      description: 'Retrieves the latest version of a workflow and its JSON content.',
      operationId: 'getWorkflowContent',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowVersionContentResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get workflow content',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/fork',
    describeRoute({
      description: 'Creates a new workflow by forking from an existing version.',
      operationId: 'forkWorkflow',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowResponseSchema)),
            },
          },
          description: 'Workflow forked successfully',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Source workflow or version not found',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Fork a workflow',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ForkWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/workflows/:workflow_id/versions',
    describeRoute({
      description:
        'Creates a new workflow version with updated workflow JSON. Uses optimistic concurrency via base_version.',
      operationId: 'createWorkflowVersion',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowVersionResponseSchema)),
            },
          },
          description: 'Version created successfully',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Forbidden - not the workflow owner',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow not found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Version conflict - base_version does not match latest',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Validation error',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Create a new version',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateWorkflowVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/workflows/published/:share_id',
    describeRoute({
      description:
        "Returns the published workflow details including the status of each\npublished asset relative to the caller's library. Authentication is required.\n",
      operationId: 'getPublishedWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PublishedWorkflowDetailSchema)),
            },
          },
          description: 'Published workflow details with asset statuses',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Share not found',
        },
        '413': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Workflow JSON too large',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Internal server error',
        },
      },
      summary: 'Get a published workflow by share ID',
      tags: ['workflows'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ share_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
