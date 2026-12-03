import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const forecastSettingsHandler = new Hono()
  .get('/forecast-settings/2026-09/forecast-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    sValidator(
      'param',
      type({
        forecastTypeId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
