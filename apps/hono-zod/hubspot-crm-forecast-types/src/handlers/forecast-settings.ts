import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const forecastSettingsHandler = new Hono()
  .get('/forecast-settings/2026-09/forecast-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    sValidator(
      'param',
      z.object({
        forecastTypeId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
