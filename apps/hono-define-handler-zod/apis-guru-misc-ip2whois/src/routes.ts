import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHandler = defineHandler({
  query: z.object({ domain: z.string(), key: z.string(), format: z.string().exactOptional() }),
})
