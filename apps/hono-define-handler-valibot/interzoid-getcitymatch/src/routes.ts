import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetcitymatchHandler = defineHandler({
  query: v.object({ license: v.string(), city: v.string() }),
  response: v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })),
})
