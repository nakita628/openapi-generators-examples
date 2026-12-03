import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHandler = defineHandler({
  query: v.partial(v.object({ test: v.pipe(v.string(), v.metadata({ deprecated: true })) })),
})
