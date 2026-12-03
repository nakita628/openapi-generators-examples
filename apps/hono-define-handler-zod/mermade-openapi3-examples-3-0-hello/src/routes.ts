import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getHelloHandler = defineHandler({
  query: z.object({ name: z.string() }),
  response: z.string(),
})
