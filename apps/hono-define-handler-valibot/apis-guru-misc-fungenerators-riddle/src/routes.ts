import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getRiddleHandler = defineHandler({ query: v.partial(v.object({ id: v.string() })) })

export const putRiddleHandler = defineHandler({
  query: v.object({ question: v.string(), category: v.string(), answer: v.string() }),
})

export const postRiddleHandler = defineHandler({
  query: v.object({ question: v.string(), category: v.string(), answer: v.string() }),
})

export const deleteRiddleHandler = defineHandler({ query: v.object({ id: v.string() }) })

export const getRiddleRandomHandler = defineHandler({
  query: v.partial(v.object({ category: v.string() })),
})

export const getRiddleSearchHandler = defineHandler({
  query: v.partial(v.object({ query: v.string(), category: v.string() })),
})
