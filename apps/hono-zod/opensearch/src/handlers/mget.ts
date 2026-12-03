import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CommonFieldSchema, CommonIdsSchema, CoreMgetOperationSchema } from '../components'

export const mgetHandler = new Hono()
  .get(
    '/_mget',
    sValidator(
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
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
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
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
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
    sValidator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMgetOperationSchema)
            .meta({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            })
            .exactOptional(),
          ids: CommonIdsSchema.exactOptional(),
        })
        .meta({
          description:
            'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_mget',
    sValidator(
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
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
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
        routing: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        stored_fields: z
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
    sValidator(
      'json',
      z
        .object({
          docs: z
            .array(CoreMgetOperationSchema)
            .meta({
              description:
                'The documents you want to retrieve. Required if no index is specified in the request URI.',
            })
            .exactOptional(),
          ids: CommonIdsSchema.exactOptional(),
        })
        .meta({
          description:
            'Document identifiers; can be either `docs` (containing full document information) or `ids` (when index is provided in the URL.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
