import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const forecastSettingsHandler = new Hono()
  .get('/forecast-settings/2026-09/forecast-types', (c) => { throw new Error('Not implemented') })
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    tbValidator(
      'param',
      Type.Object({
        forecastTypeId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
