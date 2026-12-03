import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetstateabbreviationHandler = defineHandler({
  query: v.object({ license: v.string(), state: v.string() }),
  response: v.partial(
    v.object({
      Abbreviation: v.string(),
      Code: v.string(),
      Credits: v.string(),
      State: v.string(),
    }),
  ),
})
