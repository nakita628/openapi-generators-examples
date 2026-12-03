import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getAnythingNumbersHandler = defineHandler({
  query: z.object({
    'id-exclusive-required': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().gt(10).lt(20).multipleOf(2),
      )
      .default(12)
      .meta({ examples: [14] }),
    'id-exclusive-required-schema-v4': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().gt(10).lt(20).multipleOf(2),
      )
      .default(12)
      .meta({ examples: [14] }),
  }),
})
