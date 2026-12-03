import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetcurrencyrateHandler = defineHandler({
  query: z.object({ license: z.string(), symbol: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Country: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    Rate: z.string().exactOptional(),
    Symbol: z.string().exactOptional(),
  }),
})
