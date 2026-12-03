import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ccr/auto_follow/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remote_cluster: Schema.String.annotate({
            description: 'The remote cluster containing the leader indices to match against.',
          }),
          follow_index_pattern: Schema.optionalKey(
            TypesIndexPatternSchema.annotate({
              description:
                'The name of follower index. The template {{leader_index}} can be used to derive the name of the follower index from the name of the leader index. When following a data stream, use {{leader_index}}; CCR does not support changes to the names of a follower data stream’s backing indices.',
            }),
          ),
          leader_index_patterns: Schema.optionalKey(
            TypesIndexPatternsSchema.annotate({
              description:
                'An array of simple index patterns to match against indices in the remote cluster specified by the remote_cluster field.',
            }),
          ),
          leader_index_exclusion_patterns: Schema.optionalKey(
            TypesIndexPatternsSchema.annotate({
              description:
                'An array of simple index patterns that can be used to exclude indices from being auto-followed. Indices in the remote cluster whose names are matching one or more leader_index_patterns and one or more leader_index_exclusion_patterns won’t be followed.',
            }),
          ),
          max_outstanding_read_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(12)),
          ).annotate({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          }),
          settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Settings to override from the leader index. Note that certain settings can not be overrode (e.g., index.number_of_shards).',
            }),
          ),
          max_outstanding_write_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(9)),
          ).annotate({
            description:
              'The maximum number of outstanding reads requests from the remote cluster.',
          }),
          read_poll_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index. When the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics. Then the follower will immediately attempt to read from the leader again.',
          }),
          max_read_request_operation_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5120)),
          ).annotate({
            description:
              'The maximum number of operations to pull per read from the remote cluster.',
          }),
          max_read_request_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('32mb')),
          ).annotate({
            description:
              'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          }),
          max_retry_delay: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('500ms')),
          ).annotate({
            description:
              'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when retrying.',
          }),
          max_write_buffer_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(2147483647)),
          ).annotate({
            description:
              'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the number of queued operations goes below the limit.',
          }),
          max_write_buffer_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('512mb')),
          ).annotate({
            description:
              'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be deferred until the total bytes of queued operations goes below the limit.',
          }),
          max_write_request_operation_count: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5120)),
          ).annotate({
            description:
              'The maximum number of operations per bulk write request executed on the follower.',
          }),
          max_write_request_size: TypesByteSizeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('9223372036854775807b')),
          ).annotate({
            description:
              'The maximum total bytes of operations per bulk write request executed on the follower.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ccr/auto_follow/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/auto_follow',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/pause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ccr/auto_follow/:name/resume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: TypesNameSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ccr/stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
