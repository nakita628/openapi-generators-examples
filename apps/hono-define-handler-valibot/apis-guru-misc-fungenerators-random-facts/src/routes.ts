import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getFactHandler = defineHandler({ query: v.partial(v.object({ id: v.string() })) })

export const putFactHandler = defineHandler({
  query: v.object({
    fact: v.string(),
    category: v.string(),
    subcategory: v.string(),
    tags: v.string(),
  }),
})

export const deleteFactHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const getFactCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getFactFodHandler = defineHandler({
  query: v.partial(v.object({ category: v.string() })),
})

export const getFactFodCategoriesHandler = defineHandler({})

export const getFactNumbersHandler = defineHandler({
  query: v.object({
    number: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getFactOnthisdayBornHandler = defineHandler({
  query: v.partial(v.object({ month: v.string(), day: v.string() })),
})

export const getFactOnthisdayDiedHandler = defineHandler({
  query: v.partial(v.object({ month: v.string(), day: v.string() })),
})

export const getFactOnthisdayEventHandler = defineHandler({
  query: v.partial(v.object({ month: v.string(), day: v.string() })),
})

export const getFactRandomHandler = defineHandler({
  query: v.partial(v.object({ category: v.string(), subcategory: v.string() })),
})

export const getFactSearchHandler = defineHandler({
  query: v.partial(v.object({ query: v.string(), category: v.string(), subcategory: v.string() })),
})
