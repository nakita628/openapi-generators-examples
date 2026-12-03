import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postMakePdfHandler = defineHandler({
  json: v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }),
})
