import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getPublicHistoryHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    from: z.string().exactOptional(),
    to: z.string().exactOptional(),
  }),
  response: z.object({}),
})
