import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetcountrystandardHandler = defineHandler({
  query: v.object({ license: v.string(), country: v.string() }),
  response: v.partial(
    v.object({ Code: v.string(), CountryStandard: v.string(), Credits: v.string() }),
  ),
})
