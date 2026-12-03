import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XFungeneratorsApiSecretSecurityScheme = {
  in: 'header',
  name: 'X-Fungenerators-Api-Secret',
  type: 'apiKey',
}

export const getRiddleHandler = defineHandler({
  query: z.object({ id: z.string().exactOptional() }),
})

export const putRiddleHandler = defineHandler({
  query: z.object({ question: z.string(), category: z.string(), answer: z.string() }),
})

export const postRiddleHandler = defineHandler({
  query: z.object({ question: z.string(), category: z.string(), answer: z.string() }),
})

export const deleteRiddleHandler = defineHandler({ query: z.object({ id: z.string() }) })

export const getRiddleRandomHandler = defineHandler({
  query: z.object({ category: z.string().exactOptional() }),
})

export const getRiddleSearchHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional(), category: z.string().exactOptional() }),
})
