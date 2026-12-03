import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GridpointForecastUnitsSchema, NWSForecastOfficeIdSchema } from '../components'

export const gridpointsHandler = new Hono()
  .get(
    '/gridpoints/:wfo/:x,:y',
    sValidator(
      'param',
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast',
    sValidator(
      'param',
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator('query', z.object({ units: GridpointForecastUnitsSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({
        'feature-flags': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast/hourly',
    sValidator(
      'param',
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator('query', z.object({ units: GridpointForecastUnitsSchema.exactOptional() })),
    sValidator(
      'header',
      z.object({
        'feature-flags': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['forecast_temperature_qv', 'forecast_wind_speed_qv'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/gridpoints/:wfo/:x,:y/stations',
    sValidator(
      'param',
      z.object({
        wfo: NWSForecastOfficeIdSchema,
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
