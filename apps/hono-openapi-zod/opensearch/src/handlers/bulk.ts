import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldSchema,
  CommonIndexNameSchema,
  CommonRoutingSchema,
  BulkStream200Response,
  Bulk200Response,
} from '../components'

export const bulkHandler = new Hono()
  .put(
    '/_bulk',
    describeRoute({
      operationId: 'bulk.1',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk/' },
      responses: { '200': Bulk200Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_bulk',
    describeRoute({
      operationId: 'bulk.0',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk/' },
      responses: { '200': Bulk200Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_bulk/stream',
    describeRoute({
      operationId: 'bulk_stream.1',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk-streaming/',
      },
      responses: { '200': BulkStream200Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The size of a batch operation.' })
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_bulk/stream',
    describeRoute({
      operationId: 'bulk_stream.0',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/document-apis/bulk-streaming/',
      },
      responses: { '200': BulkStream200Response },
    }),
    validator(
      'query',
      z.object({
        _source: z
          .union([
            z.stringbool(),
            z
              .union([
                CommonFieldSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(CommonFieldSchema),
                ),
              ])
              .meta({
                description:
                  'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
              }),
          ])
          .meta({
            description:
              'Defines how to fetch a source. Fetching can be disabled entirely, or the source can be filtered.\nUse this setting with the `_source_includes` and `_source_excludes` parameters.',
          })
          .exactOptional(),
        _source_excludes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        _source_includes: z
          .union([
            CommonFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonFieldSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
          })
          .exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The size of a batch operation.' })
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: z
          .union([
            z
              .stringbool()
              .meta({ description: 'Whether to refresh the affected shards immediately.' }),
            z.literal('false').meta({ description: 'Do not refresh the affected shards.' }),
            z.literal('true').meta({ description: 'Refresh the affected shards immediately.' }),
            z
              .literal('wait_for')
              .meta({ description: 'Wait for the changes to become visible before replying.' }),
          ])
          .exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: z
          .union([
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.string().regex(/^[+-]?\d+$/),
              ])
              .meta({ description: 'The number of active shards to wait for.' }),
            z
              .union([
                z.literal('all').meta({ description: 'Wait for all shards to be active.' }),
                z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .null()
                    .meta({
                      description:
                        'null represents the default value (which defaults to one shard copy).',
                    }),
                ),
              ])
              .meta({ description: 'Determines how many shards to wait for.' }),
          ])
          .meta({
            description:
              'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
