import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetcitystandardHandler = defineHandler({
  query: v.object({ license: v.string(), city: v.string() }),
  response: v.partial(
    v.object({ CityStandard: v.string(), Code: v.string(), Credits: v.string() }),
  ),
})
