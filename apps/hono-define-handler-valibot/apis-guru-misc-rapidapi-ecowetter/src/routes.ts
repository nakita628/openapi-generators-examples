import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getPublicHistoryHandler = defineHandler({
  query: v.partial(v.object({ q: v.string(), from: v.string(), to: v.string() })),
  response: v.object({}),
})
