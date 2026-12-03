import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetareacodefromnumberHandler = defineHandler({
  query: v.object({ license: v.string(), number: v.string() }),
  response: v.partial(
    v.object({
      Abbreviation: v.string(),
      AreaCode: v.string(),
      Code: v.string(),
      Credits: v.string(),
      Locale: v.string(),
      PrimaryCity: v.string(),
    }),
  ),
})
