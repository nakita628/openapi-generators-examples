import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIndexNameSchema,
  CommonSortOrderSchema,
  ListHelp200Response,
  ListIndices200Response,
  ListShards200Response,
} from '../components'

export const listHandler = new Hono()
  .get(
    '/_list',
    describeRoute({
      operationId: 'list.help.0',
      description: 'Returns help for the List APIs.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/list/index/' },
      responses: { '200': ListHelp200Response },
    }),
    validator(
      'query',
      z.object({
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
  .get(
    '/_list/indices',
    describeRoute({
      operationId: 'list.indices.0',
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/list/list-indices/' },
      responses: { '200': ListIndices200Response },
    }),
    validator(
      'query',
      z.object({
        bytes: z
          .union([
            z.literal('b'),
            z.enum(['kb', 'k']),
            z.enum(['mb', 'm']),
            z.enum(['gb', 'g']),
            z.enum(['tb', 't']),
            z.enum(['pb', 'p']),
          ])
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: z
          .union([
            z.enum(['green', 'GREEN']).meta({ description: 'All shards are assigned.' }),
            z
              .enum(['yellow', 'YELLOW'])
              .meta({
                description:
                  'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
              }),
            z
              .enum(['red', 'RED'])
              .meta({
                description:
                  'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
              }),
          ])
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: z
          .union([
            z.literal('nanos'),
            z.literal('micros'),
            z.literal('ms'),
            z.literal('s'),
            z.literal('m'),
            z.literal('h'),
            z.literal('d'),
          ])
          .meta({
            description:
              'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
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
  .get(
    '/_list/indices/:index',
    describeRoute({
      operationId: 'list.indices.1',
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/list/list-indices/' },
      responses: { '200': ListIndices200Response },
    }),
    validator(
      'param',
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        bytes: z
          .union([
            z.literal('b'),
            z.enum(['kb', 'k']),
            z.enum(['mb', 'm']),
            z.enum(['gb', 'g']),
            z.enum(['tb', 't']),
            z.enum(['pb', 'p']),
          ])
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: z
          .union([
            z.union([
              z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
              z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
              z
                .literal('hidden')
                .meta({
                  description:
                    'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                }),
              z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
              z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.union([
                  z.literal('all').meta({ description: 'Match any index, including hidden ones.' }),
                  z.literal('closed').meta({ description: 'Match closed, non-hidden indexes.' }),
                  z
                    .literal('hidden')
                    .meta({
                      description:
                        'Match hidden indexes. Must be combined with `open`, `closed`, or both.',
                    }),
                  z.literal('none').meta({ description: 'Wildcard expressions are not accepted.' }),
                  z.literal('open').meta({ description: 'Match open, non-hidden indexes.' }),
                ]),
              ),
            ),
          ])
          .meta({
            description:
              'Specifies the type of index that wildcard expressions can match. Supports comma-separated values.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: z
          .union([
            z.enum(['green', 'GREEN']).meta({ description: 'All shards are assigned.' }),
            z
              .enum(['yellow', 'YELLOW'])
              .meta({
                description:
                  'All primary shards are assigned, but one or more replica shards are\nunassigned. If a node in the cluster fails, some data could be unavailable\nuntil that node is repaired.\n',
              }),
            z
              .enum(['red', 'RED'])
              .meta({
                description:
                  'One or more primary shards are unassigned, so some data is unavailable. This\ncan occur briefly during cluster startup as primary shards are assigned.\n',
              }),
          ])
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: z
          .union([
            z.literal('nanos'),
            z.literal('micros'),
            z.literal('ms'),
            z.literal('s'),
            z.literal('m'),
            z.literal('h'),
            z.literal('d'),
          ])
          .meta({
            description:
              'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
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
  .get(
    '/_list/shards',
    describeRoute({
      operationId: 'list.shards.0',
      description: 'Returns paginated details of shard allocation on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/list/list-shards/' },
      responses: { '200': ListShards200Response },
    }),
    validator(
      'query',
      z.object({
        bytes: z
          .union([
            z.literal('b'),
            z.enum(['kb', 'k']),
            z.enum(['mb', 'm']),
            z.enum(['gb', 'g']),
            z.enum(['tb', 't']),
            z.enum(['pb', 'p']),
          ])
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: z
          .union([
            z.literal('nanos'),
            z.literal('micros'),
            z.literal('ms'),
            z.literal('s'),
            z.literal('m'),
            z.literal('h'),
            z.literal('d'),
          ])
          .meta({
            description:
              'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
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
  .get(
    '/_list/shards/:index',
    describeRoute({
      operationId: 'list.shards.1',
      description: 'Returns paginated details of shard allocation on nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/list/list-shards/' },
      responses: { '200': ListShards200Response },
    }),
    validator(
      'param',
      z.object({
        index: z
          .union([
            CommonIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonIndexNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`).\nTo target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        bytes: z
          .union([
            z.literal('b'),
            z.enum(['kb', 'k']),
            z.enum(['mb', 'm']),
            z.enum(['gb', 'g']),
            z.enum(['tb', 't']),
            z.enum(['pb', 'p']),
          ])
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: z
          .union([
            z.literal('nanos'),
            z.literal('micros'),
            z.literal('ms'),
            z.literal('s'),
            z.literal('m'),
            z.literal('h'),
            z.literal('d'),
          ])
          .meta({
            description:
              'Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://opensearch.org/docs/latest/api-reference/units/).',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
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
