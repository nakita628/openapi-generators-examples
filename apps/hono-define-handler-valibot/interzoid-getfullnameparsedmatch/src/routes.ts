import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetfullnameparsedmatchHandler = defineHandler({
  query: v.object({ license: v.string(), firstname: v.string(), lastname: v.string() }),
  response: v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
})
