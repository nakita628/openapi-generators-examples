import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHandler = defineHandler({
  query: z.object({ test: z.string().meta({ deprecated: true }).exactOptional() }),
})
