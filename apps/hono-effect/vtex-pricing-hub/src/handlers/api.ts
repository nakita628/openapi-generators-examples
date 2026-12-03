import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { GetPricesRequestObjectSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accountName: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'x-vtex-api-appkey': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
        ),
        'x-vtex-api-apptoken': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(GetPricesRequestObjectSchema)),
  (c) => { throw new Error('Not implemented') },
)
