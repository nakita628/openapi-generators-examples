import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonFieldSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonNodeIdSchema,
} from '../components'

export const catHandler = new Hono()
  .get(
    '/_cat',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('json', z.object({ pit_id: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/pit_segments/_all',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ name: CommonNameSchema })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
