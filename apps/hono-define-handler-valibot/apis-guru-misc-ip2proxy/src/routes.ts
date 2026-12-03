import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getHandler = defineHandler({
  query: v.object({
    package: v.optional(v.string()),
    ip: v.string(),
    format: v.optional(v.picklist(['json', 'xml'])),
    key: v.string(),
  }),
})
