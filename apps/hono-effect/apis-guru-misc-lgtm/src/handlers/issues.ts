import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const issuesHandler = new Hono().get(
  '/issues/:project-id/:alert-key',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'project-id': Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
        'alert-key': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
