import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const forecastSettingsHandler = new Hono()
  .get('/forecast-settings/2026-09/forecast-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forecastTypeId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
