import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getCityHandler = defineHandler({
  query: z.object({
    key: z.string(),
    lng: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    lat: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    format: z.enum(['json', 'xml']).exactOptional(),
  }),
})
