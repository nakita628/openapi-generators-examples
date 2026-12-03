import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetcurrencyrateHandler = defineHandler({
  query: v.object({ license: v.string(), symbol: v.string() }),
  response: v.partial(
    v.object({
      Code: v.string(),
      Country: v.string(),
      Credits: v.string(),
      Name: v.string(),
      Rate: v.string(),
      Symbol: v.string(),
    }),
  ),
})
