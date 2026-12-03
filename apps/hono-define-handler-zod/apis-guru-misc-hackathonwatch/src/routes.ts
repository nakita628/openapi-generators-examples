import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHackathonsComingJsonHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const getHackathonsIdJsonHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getSwaggerDocJsonHandler = defineHandler({})

export const getSwaggerDocNameJsonHandler = defineHandler({ param: z.object({ name: z.string() }) })
