import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetfullnamematchHandler = defineHandler({
  query: v.object({ license: v.string(), fullname: v.string() }),
  response: v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
})
