import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getConvertcurrencyHandler = defineHandler({
  query: z.object({ license: z.string(), from: z.string(), to: z.string(), amount: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Converted: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Currency: z.string().exactOptional(),
  }),
})
