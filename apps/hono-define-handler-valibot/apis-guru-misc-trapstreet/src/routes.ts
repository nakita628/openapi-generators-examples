import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  response: v.partial(v.object({ description: v.string(), trap: v.boolean() })),
})
