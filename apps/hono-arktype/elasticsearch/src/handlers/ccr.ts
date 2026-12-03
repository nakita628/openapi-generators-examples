import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ccr/auto_follow/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        remote_cluster: type('string').describe(
          'The remote cluster containing the leader indices to match against.',
        ),
        'follow_index_pattern?': TypesIndexPatternSchema.describe(
          'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
        ),
        'leader_index_patterns?': TypesIndexPatternsSchema.describe(
          'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
        ),
        'leader_index_exclusion_patterns?': TypesIndexPatternsSchema.describe(
          'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
        ),
        'max_outstanding_read_requests?': type('number').describe(
          'The maximum number of outstanding reads requests from the remote cluster.',
        ),
        'settings?': type({ '[string]': type({}) }).describe(
          'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
        ),
        'max_outstanding_write_requests?': type('number').describe(
          'The maximum number of outstanding reads requests from the remote cluster.',
        ),
        'read_poll_timeout?': TypesDurationSchema.describe(
          'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
        ),
        'max_read_request_operation_count?': type('number').describe(
          'The maximum number of operations to pull per read from the remote cluster.',
        ),
        'max_read_request_size?': TypesByteSizeSchema.describe(
          'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
        ),
        'max_retry_delay?': TypesDurationSchema.describe(
          'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
        ),
        'max_write_buffer_count?': type('number').describe(
          'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
        ),
        'max_write_buffer_size?': TypesByteSizeSchema.describe(
          'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
        ),
        'max_write_request_operation_count?': type('number').describe(
          'The maximum number of operations per bulk write request executed on the follower.',
        ),
        'max_write_request_size?': TypesByteSizeSchema.describe(
          'The maximum total bytes of operations per bulk write request executed on the follower.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ccr/auto_follow/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/auto_follow',
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/pause',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/resume',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator('query', type({ 'master_timeout?': TypesDurationSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/stats',
    sValidator(
      'query',
      type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
