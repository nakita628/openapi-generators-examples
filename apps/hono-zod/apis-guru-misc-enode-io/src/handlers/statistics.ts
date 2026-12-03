import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statisticsHandler = new Hono().get(
  '/statistics/charging',
  sValidator(
    'query',
    z.object({
      resolution: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).default('DAY').exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date().exactOptional(),
      vehicleId: z.string().min(1).exactOptional(),
      chargingLocationId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
