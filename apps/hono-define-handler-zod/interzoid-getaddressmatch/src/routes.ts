import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetaddressmatchHandler = defineHandler({
  query: z.object({ license: z.string(), address: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Simkey: z.string().exactOptional(),
  }),
})
