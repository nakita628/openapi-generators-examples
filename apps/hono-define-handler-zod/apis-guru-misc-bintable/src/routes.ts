import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResponseItemSchema = z.object({
  data: z.object({}),
  message: z.string().meta({ examples: ['SUCCESS'] }),
  result: z.int().meta({ examples: [200] }),
})

export type ResponseItem = z.infer<typeof ResponseItemSchema>

export const getBalanceHandler = defineHandler({ query: z.object({ api_key: z.string() }) })

export const getBinHandler = defineHandler({
  param: z.object({ bin: z.string() }),
  query: z.object({ api_key: z.string() }),
  response: z.array(ResponseItemSchema),
})
