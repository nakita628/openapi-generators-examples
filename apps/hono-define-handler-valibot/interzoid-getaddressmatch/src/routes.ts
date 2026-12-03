import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetaddressmatchHandler = defineHandler({
  query: v.object({ license: v.string(), address: v.string() }),
  response: v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
})
