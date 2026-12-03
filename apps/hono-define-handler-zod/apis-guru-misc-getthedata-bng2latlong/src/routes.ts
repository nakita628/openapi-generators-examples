import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getBng2latlongEastingNorthingHandler = defineHandler({
  param: z.object({
    easting: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    northing: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    easting: z
      .int()
      .meta({ examples: [326897] })
      .exactOptional(),
    error: z
      .string()
      .meta({
        examples: [
          'Both <easting> and <northing> must be provided, must be positive integers, and must be within range.',
        ],
      })
      .exactOptional(),
    latitude: z
      .number()
      .meta({ examples: [55.95271] })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ examples: [-3.17227] })
      .exactOptional(),
    northing: z
      .int()
      .meta({ examples: [673919] })
      .exactOptional(),
    status: z.enum(['ok', 'error']).exactOptional(),
  }),
})
