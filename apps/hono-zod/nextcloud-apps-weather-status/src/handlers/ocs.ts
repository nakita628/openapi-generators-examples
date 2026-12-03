import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/mode',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        mode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New mode' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/use-personal',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/location',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        address: z
          .string()
          .nullable()
          .meta({ description: 'Any approximative or exact address' })
          .exactOptional(),
        lat: z
          .number()
          .nullable()
          .meta({ description: 'Latitude in decimal degree format' })
          .exactOptional(),
        lon: z
          .number()
          .nullable()
          .meta({ description: 'Longitude in decimal degree format' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/forecast',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/weather_status/api/v1/favorites',
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({ favorites: z.array(z.string()).meta({ description: 'Favorite addresses' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
