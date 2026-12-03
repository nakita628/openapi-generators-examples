import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statusHandler = new Hono()
  .get('/status/config', (c) => { throw new Error('Not implemented') })
  .get('/status/runtimeinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/tsdb',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/status/tsdb/blocks', (c) => { throw new Error('Not implemented') })
  .get('/status/walreplay', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/self_metrics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ metric_name_pattern: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
