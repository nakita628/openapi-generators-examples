import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { UsVerificationsWritableSchema } from '../components'

export const usVerificationsHandler = new Hono().post(
  '/us_verifications',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        case: Schema.Literals(['upper', 'proper']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('upper')),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UsVerificationsWritableSchema)),
  sValidator('form', Schema.toStandardSchemaV1(UsVerificationsWritableSchema)),
  (c) => { throw new Error('Not implemented') },
)
