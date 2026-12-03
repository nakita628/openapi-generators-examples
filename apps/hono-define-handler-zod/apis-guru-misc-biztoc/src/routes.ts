import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getAiNewsHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
})
