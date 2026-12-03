import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getFactHandler = defineHandler({ query: z.object({ id: z.string().exactOptional() }) })

export const putFactHandler = defineHandler({
  query: z.object({
    fact: z.string(),
    category: z.string(),
    subcategory: z.string(),
    tags: z.string(),
  }),
})

export const deleteFactHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const getFactCategoriesHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getFactFodHandler = defineHandler({
  query: z.object({ category: z.string().exactOptional() }),
})

export const getFactFodCategoriesHandler = defineHandler({})

export const getFactNumbersHandler = defineHandler({
  query: z.object({
    number: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getFactOnthisdayBornHandler = defineHandler({
  query: z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
})

export const getFactOnthisdayDiedHandler = defineHandler({
  query: z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
})

export const getFactOnthisdayEventHandler = defineHandler({
  query: z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }),
})

export const getFactRandomHandler = defineHandler({
  query: z.object({
    category: z.string().exactOptional(),
    subcategory: z.string().exactOptional(),
  }),
})

export const getFactSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    category: z.string().exactOptional(),
    subcategory: z.string().exactOptional(),
  }),
})
