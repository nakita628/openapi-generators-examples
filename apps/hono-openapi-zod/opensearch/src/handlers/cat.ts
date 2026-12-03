import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonNodeIdSchema,
  CatAliases200Response,
  CatAllPitSegments200Response,
  CatAllocation200Response,
  CatClusterManager200Response,
  CatCount200Response,
  CatFielddata200Response,
  CatHealth200Response,
  CatHelp200Response,
  CatIndices200Response,
  CatMaster200Response,
  CatNodeattrs200Response,
  CatNodes200Response,
  CatPendingTasks200Response,
  CatPitSegments200Response,
  CatPlugins200Response,
  CatRecovery200Response,
  CatRepositories200Response,
  CatSegmentReplication200Response,
  CatSegments200Response,
  CatShards200Response,
  CatSnapshots200Response,
  CatTasks200Response,
  CatTemplates200Response,
  CatThreadPool200Response,
} from '../components'

export const catHandler = new Hono()
  .get(
    '/_cat',
    describeRoute({
      operationId: 'cat.help.0',
      description: 'Returns help for the Cat APIs.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/index/' },
      responses: { '200': CatHelp200Response },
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
    '/_cat/aliases',
    describeRoute({
      operationId: 'cat.aliases.0',
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-aliases/' },
      responses: { '200': CatAliases200Response },
    }),
    validator(
      'query',
      z.object({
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/aliases/:name',
    describeRoute({
      operationId: 'cat.aliases.1',
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-aliases/' },
      responses: { '200': CatAliases200Response },
    }),
    validator(
      'param',
      z.object({
        name: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/allocation',
    describeRoute({
      operationId: 'cat.allocation.0',
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-allocation/' },
      responses: { '200': CatAllocation200Response },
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
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/allocation/:node_id',
    describeRoute({
      operationId: 'cat.allocation.1',
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-allocation/' },
      responses: { '200': CatAllocation200Response },
    }),
    validator(
      'param',
      z.object({
        node_id: z
          .union([
            CommonNodeIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNodeIdSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of node IDs used to filter results. Supports [node filters](https://opensearch.org/docs/latest/api-reference/nodes-apis/index/#node-filters).',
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
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/cluster_manager',
    describeRoute({
      operationId: 'cat.cluster_manager.0',
      description: 'Returns information about the cluster-manager node.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-cluster_manager/',
      },
      responses: { '200': CatClusterManager200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/count',
    describeRoute({
      operationId: 'cat.count.0',
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-count/' },
      responses: { '200': CatCount200Response },
    }),
    validator(
      'query',
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/count/:index',
    describeRoute({
      operationId: 'cat.count.1',
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-count/' },
      responses: { '200': CatCount200Response },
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
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/fielddata',
    describeRoute({
      operationId: 'cat.fielddata.0',
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-field-data/' },
      responses: { '200': CatFielddata200Response },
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
        fields: z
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
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/fielddata/:fields',
    describeRoute({
      operationId: 'cat.fielddata.1',
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-field-data/' },
      responses: { '200': CatFielddata200Response },
    }),
    validator(
      'param',
      z.object({
        fields: z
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
        fields: z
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
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/health',
    describeRoute({
      operationId: 'cat.health.0',
      description: 'Returns a concise representation of the cluster health.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-health/' },
      responses: { '200': CatHealth200Response },
    }),
    validator(
      'query',
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        ts: z.stringbool().default(true).exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/indices',
    describeRoute({
      operationId: 'cat.indices.0',
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-indices/' },
      responses: { '200': CatIndices200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/indices/:index',
    describeRoute({
      operationId: 'cat.indices.1',
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-indices/' },
      responses: { '200': CatIndices200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/master',
    describeRoute({
      operationId: 'cat.master.0',
      deprecated: true,
      description: 'Returns information about the cluster-manager node.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-cluster_manager/',
      },
      responses: { '200': CatMaster200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/nodeattrs',
    describeRoute({
      operationId: 'cat.nodeattrs.0',
      description: 'Returns information about custom node attributes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-nodeattrs/' },
      responses: { '200': CatNodeattrs200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/nodes',
    describeRoute({
      operationId: 'cat.nodes.0',
      description: 'Returns basic statistics about the performance of cluster nodes.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-nodes/' },
      responses: { '200': CatNodes200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        full_id: z
          .union([z.stringbool(), z.string()])
          .default(false)
          .meta({
            description:
              'Certain APIs may return values, including numbers such as epoch timestamps, as strings. This setting captures\nthis behavior while keeping the semantics of the field type.\n\nDepending on the target language, code generators can keep the union or remove it and leniently parse\nstrings to the target type.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/pending_tasks',
    describeRoute({
      operationId: 'cat.pending_tasks.0',
      description: "Returns a concise representation of the cluster's pending tasks.",
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-pending-tasks/',
      },
      responses: { '200': CatPendingTasks200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/pit_segments',
    describeRoute({
      operationId: 'cat.pit_segments.0',
      description: 'Lists one or several CAT point-in-time segments.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/' },
      responses: { '200': CatPitSegments200Response },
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
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    validator('json', z.object({ pit_id: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/pit_segments/_all',
    describeRoute({
      operationId: 'cat.all_pit_segments.0',
      description: 'Lists all active CAT point-in-time segments.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/search-plugins/point-in-time-api/' },
      responses: { '200': CatAllPitSegments200Response },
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
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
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
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/plugins',
    describeRoute({
      operationId: 'cat.plugins.0',
      description:
        'Returns information about the names, components, and versions of the installed plugins.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-plugins/' },
      responses: { '200': CatPlugins200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/recovery',
    describeRoute({
      operationId: 'cat.recovery.0',
      description: 'Returns all completed and ongoing index and shard recoveries.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-plugins/' },
      responses: { '200': CatRecovery200Response },
    }),
    validator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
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
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/recovery/:index',
    describeRoute({
      operationId: 'cat.recovery.1',
      description: 'Returns all completed and ongoing index and shard recoveries.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-plugins/' },
      responses: { '200': CatRecovery200Response },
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
        active_only: z.stringbool().default(false).exactOptional(),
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
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/repositories',
    describeRoute({
      operationId: 'cat.repositories.0',
      description: 'Returns information about all snapshot repositories for a cluster.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-repositories/',
      },
      responses: { '200': CatRepositories200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/segment_replication',
    describeRoute({
      operationId: 'cat.segment_replication.0',
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-segment-replication/',
      },
      responses: { '200': CatSegmentReplication200Response },
    }),
    validator(
      'query',
      z.object({
        active_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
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
        completed_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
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
        shards: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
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
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/segment_replication/:index',
    describeRoute({
      operationId: 'cat.segment_replication.1',
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-segment-replication/',
      },
      responses: { '200': CatSegmentReplication200Response },
    }),
    validator(
      'param',
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        active_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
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
        completed_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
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
        shards: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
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
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/segments',
    describeRoute({
      operationId: 'cat.segments.0',
      description: 'Provides low-level information about the segments in the shards of an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-segments/' },
      responses: { '200': CatSegments200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/segments/:index',
    describeRoute({
      operationId: 'cat.segments.1',
      description: 'Provides low-level information about the segments in the shards of an index.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-segments/' },
      responses: { '200': CatSegments200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/shards',
    describeRoute({
      operationId: 'cat.shards.0',
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-shards/' },
      responses: { '200': CatShards200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/shards/:index',
    describeRoute({
      operationId: 'cat.shards.1',
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-shards/' },
      responses: { '200': CatShards200Response },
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
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/snapshots',
    describeRoute({
      operationId: 'cat.snapshots.0',
      description: 'Lists all of the snapshots stored in a specific repository.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-snapshots/' },
      responses: { '200': CatSnapshots200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        repository: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/snapshots/:repository',
    describeRoute({
      operationId: 'cat.snapshots.1',
      description: 'Lists all of the snapshots stored in a specific repository.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-snapshots/' },
      responses: { '200': CatSnapshots200Response },
    }),
    validator(
      'param',
      z.object({
        repository: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        repository: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/tasks',
    describeRoute({
      operationId: 'cat.tasks.0',
      description: 'Lists the progress of all tasks currently running on the cluster.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-tasks/' },
      responses: { '200': CatTasks200Response },
    }),
    validator(
      'query',
      z.object({
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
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
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/templates',
    describeRoute({
      operationId: 'cat.templates.0',
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-templates/' },
      responses: { '200': CatTemplates200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/templates/:name',
    describeRoute({
      operationId: 'cat.templates.1',
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
      externalDocs: { url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-templates/' },
      responses: { '200': CatTemplates200Response },
    }),
    validator('param', z.object({ name: CommonNameSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/thread_pool',
    describeRoute({
      operationId: 'cat.thread_pool.0',
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-thread-pool/',
      },
      responses: { '200': CatThreadPool200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
    '/_cat/thread_pool/:thread_pool_patterns',
    describeRoute({
      operationId: 'cat.thread_pool.1',
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/cat/cat-thread-pool/',
      },
      responses: { '200': CatThreadPool200Response },
    }),
    validator(
      'param',
      z.object({
        thread_pool_patterns: z
          .union([
            CommonNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CommonNameSchema),
            ),
          ])
          .meta({
            description:
              'A comma-separated list of aliases to retrieve. Supports wildcards (`*`).  To retrieve all aliases, omit this parameter or use `*` or `_all`.',
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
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
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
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
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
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
