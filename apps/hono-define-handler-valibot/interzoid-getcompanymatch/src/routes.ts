import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetcompanymatchHandler = defineHandler({
  query: v.object({ license: v.string(), company: v.string() }),
  response: v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
})
