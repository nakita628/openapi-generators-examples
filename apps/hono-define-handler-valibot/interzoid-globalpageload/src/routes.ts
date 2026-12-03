import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getGlobalpageloadHandler = defineHandler({
  query: v.object({ license: v.string(), origin: v.string(), url: v.string() }),
  response: v.partial(
    v.object({
      Code: v.string(),
      Contents: v.string(),
      Credits: v.string(),
      Origin: v.string(),
      PageResponseStatus: v.string(),
      Seconds: v.string(),
    }),
  ),
})
