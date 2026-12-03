import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ccr/auto_follow/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        remote_cluster: Type.String({
          description: 'The remote cluster containing the leader indices to match against.',
        }),
        follow_index_pattern: Type.Optional(TypesIndexPatternSchema),
        leader_index_patterns: Type.Optional(TypesIndexPatternsSchema),
        leader_index_exclusion_patterns: Type.Optional(TypesIndexPatternsSchema),
        max_outstanding_read_requests: Type.Optional(
          Type.Number({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
            default: 12,
          }),
        ),
        settings: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
          }),
        ),
        max_outstanding_write_requests: Type.Optional(
          Type.Number({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
            default: 9,
          }),
        ),
        read_poll_timeout: Type.Optional(
          Type.Intersect([TypesDurationSchema], {
            default: '1m',
            description:
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
          }),
        ),
        max_read_request_operation_count: Type.Optional(
          Type.Number({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
            default: 5120,
          }),
        ),
        max_read_request_size: Type.Optional(
          Type.Intersect([TypesByteSizeSchema], {
            default: '32mb',
            description:
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          }),
        ),
        max_retry_delay: Type.Optional(
          Type.Intersect([TypesDurationSchema], {
            default: '500ms',
            description:
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
          }),
        ),
        max_write_buffer_count: Type.Optional(
          Type.Number({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
            default: 2147483647,
          }),
        ),
        max_write_buffer_size: Type.Optional(
          Type.Intersect([TypesByteSizeSchema], {
            default: '512mb',
            description:
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
          }),
        ),
        max_write_request_operation_count: Type.Optional(
          Type.Number({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
            default: 5120,
          }),
        ),
        max_write_request_size: Type.Optional(
          Type.Intersect([TypesByteSizeSchema], {
            default: '9223372036854775807b',
            description:
              'The maximum total bytes of operations per bulk write request executed on the follower.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ccr/auto_follow/:name',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/auto_follow',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/pause',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/resume',
    tbValidator('param', Type.Object({ name: TypesNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/stats',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
