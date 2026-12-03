import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonConflictsSchema,
  CommonDurationSchema,
  CommonIdSchema,
  CommonScriptSchema,
  CoreReindexDestinationSchema,
  CoreReindexSourceSchema,
  ReindexRethrottle200Response,
  Reindex200Response,
} from '../components'

export const reindexHandler = new Hono()
  .post(
    '/_reindex',
    describeRoute({
      operationId: 'reindex.0',
      description:
        'Allows to copy documents from one index to another, optionally filtering the source\ndocuments by a query, changing the destination index settings, or fetching the\ndocuments from a remote cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/im-plugin/reindex-data/' },
      responses: { '200': Reindex200Response },
    }),
    validator(
      'query',
      z.object({
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Maximum number of documents to process. By default, all documents.',
          })
          .exactOptional(),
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
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        require_alias: z.stringbool().exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        slices: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'The number of slices to use.' }),
            z
              .union([
                z
                  .literal('auto')
                  .meta({ description: 'Automatically determine the number of slices.' }),
              ])
              .meta({ description: 'The method to calculate the number of slices.' }),
          ])
          .meta({ description: 'The slice configuration used to parallelize a process.' })
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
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
        wait_for_completion: z.stringbool().default(true).exactOptional(),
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
    validator(
      'json',
      z
        .object({
          conflicts: CommonConflictsSchema.exactOptional(),
          dest: CoreReindexDestinationSchema,
          max_docs: z
            .int32()
            .meta({ description: 'The maximum number of documents to reindex.' })
            .exactOptional(),
          script: CommonScriptSchema.exactOptional(),
          size: z.int32().exactOptional(),
          source: CoreReindexSourceSchema,
        })
        .meta({
          description:
            'The search definition using the Query DSL and the prototype for the index request.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_reindex/:task_id/_rethrottle',
    describeRoute({
      operationId: 'reindex_rethrottle.0',
      description: 'Changes the number of requests per second for a particular reindex operation.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': ReindexRethrottle200Response },
    }),
    validator('param', z.object({ task_id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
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
