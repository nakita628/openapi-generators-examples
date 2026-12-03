import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getGetcompanymatchHandler = defineHandler({
  query: z.object({ license: z.string(), company: z.string() }),
  response: z.object({
    Code: z.string().exactOptional(),
    Credits: z.string().exactOptional(),
    Simkey: z.string().exactOptional(),
  }),
})
