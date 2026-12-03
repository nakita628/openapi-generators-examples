import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getContentJsonHandler = defineHandler({
  query: v.object({ sql: v.string(), _shape: v.literal('array') }),
  response: v.array(v.object({})),
})
