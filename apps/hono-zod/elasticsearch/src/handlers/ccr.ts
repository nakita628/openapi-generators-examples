import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesDurationSchema,
  TypesNameSchema,
  TypesByteSizeSchema,
  TypesIndexPatternSchema,
  TypesIndexPatternsSchema,
} from '../components'

export const ccrHandler = new Hono()
  .get(
    '/_ccr/auto_follow/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ccr/auto_follow/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        remote_cluster: z
          .string()
          .meta({
            description: 'The remote cluster containing the leader indices to match against.',
          }),
        follow_index_pattern: TypesIndexPatternSchema.meta({
          description:
            'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
        }).exactOptional(),
        leader_index_patterns: TypesIndexPatternsSchema.meta({
          description:
            'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
        }).exactOptional(),
        leader_index_exclusion_patterns: TypesIndexPatternsSchema.meta({
          description:
            'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
        }).exactOptional(),
        max_outstanding_read_requests: z
          .number()
          .default(12)
          .meta({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          })
          .exactOptional(),
        settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
          })
          .exactOptional(),
        max_outstanding_write_requests: z
          .number()
          .default(9)
          .meta({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          })
          .exactOptional(),
        read_poll_timeout: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
          })
          .exactOptional(),
        max_read_request_operation_count: z
          .number()
          .default(5120)
          .meta({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
          })
          .exactOptional(),
        max_read_request_size: TypesByteSizeSchema.default('32mb')
          .meta({
            description:
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          })
          .exactOptional(),
        max_retry_delay: TypesDurationSchema.default('500ms')
          .meta({
            description:
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
          })
          .exactOptional(),
        max_write_buffer_count: z
          .number()
          .default(2147483647)
          .meta({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
          })
          .exactOptional(),
        max_write_buffer_size: TypesByteSizeSchema.default('512mb')
          .meta({
            description:
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
          })
          .exactOptional(),
        max_write_request_operation_count: z
          .number()
          .default(5120)
          .meta({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
          })
          .exactOptional(),
        max_write_request_size: TypesByteSizeSchema.default('9223372036854775807b')
          .meta({
            description:
              'The maximum total bytes of operations per bulk write request executed on the follower.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ccr/auto_follow/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/auto_follow',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/pause',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/resume',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/stats',
    sValidator(
      'query',
      z.object({
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
