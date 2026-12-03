import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getV1EmailDisposableHandler = defineHandler({
  query: v.object({
    format: v.optional(v.picklist(['json', 'xml'])),
    email: v.string(),
    key: v.string(),
  }),
})
