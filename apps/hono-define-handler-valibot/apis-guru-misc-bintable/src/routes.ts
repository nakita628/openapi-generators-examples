import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResponseItemSchema = v.object({
  data: v.object({}),
  message: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
  result: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
})

export type ResponseItem = v.InferOutput<typeof ResponseItemSchema>

export const getBalanceHandler = defineHandler({ query: v.object({ api_key: v.string() }) })

export const getBinHandler = defineHandler({
  param: v.object({ bin: v.string() }),
  query: v.object({ api_key: v.string() }),
  response: v.array(ResponseItemSchema),
})
