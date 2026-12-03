import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getContentJsonHandler = defineHandler({
  query: z.object({ sql: z.string(), _shape: z.literal('array') }),
  response: z.array(z.object({})),
})
