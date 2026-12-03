import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHelloHandler = defineHandler({
  query: v.object({ name: v.string() }),
  response: v.string(),
})
