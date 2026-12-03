import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGetemailinfoHandler = defineHandler({
  query: v.object({ license: v.string(), email: v.string() }),
  response: v.partial(
    v.object({
      Code: v.string(),
      Credits: v.string(),
      Email: v.string(),
      Geolocation: v.string(),
      Info: v.string(),
      IsDisposable: v.string(),
      IsEducational: v.string(),
      IsGeneric: v.string(),
      IsGovernment: v.string(),
      IsOrganizational: v.string(),
      IsVulgar: v.string(),
      Response: v.string(),
    }),
  ),
})
