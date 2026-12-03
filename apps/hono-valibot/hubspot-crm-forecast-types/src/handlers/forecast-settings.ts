import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const forecastSettingsHandler = new Hono()
  .get('/forecast-settings/2026-09/forecast-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    sValidator(
      'param',
      v.object({
        forecastTypeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
