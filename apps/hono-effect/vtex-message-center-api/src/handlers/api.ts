import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        EmailProvider: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('help@valdie.co')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
