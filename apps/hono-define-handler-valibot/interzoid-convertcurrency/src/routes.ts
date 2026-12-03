import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getConvertcurrencyHandler = defineHandler({
  query: v.object({ license: v.string(), from: v.string(), to: v.string(), amount: v.string() }),
  response: v.partial(
    v.object({
      Code: v.string(),
      Converted: v.string(),
      Credits: v.string(),
      Currency: v.string(),
    }),
  ),
})
