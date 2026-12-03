import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetglobalnumberinfoHandler = defineHandler({
  query: v.object({ license: v.string(), intlnumber: v.string() }),
  response: v.partial(
    v.object({
      Code: v.string(),
      Country: v.string(),
      Credits: v.string(),
      Language2: v.string(),
      Language3: v.string(),
      Mobile: v.string(),
      PrimaryCity: v.string(),
      PrimaryLanguage: v.string(),
      Region: v.string(),
      Wealth: v.string(),
    }),
  ),
})
