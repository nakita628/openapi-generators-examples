import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHandler = defineHandler({
  query: v.object({ domain: v.string(), key: v.string(), format: v.optional(v.string()) }),
})
