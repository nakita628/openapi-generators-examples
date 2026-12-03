import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postSubscribeHandler = defineHandler({
  json: v.partial(v.object({ url: v.pipe(v.string(), v.url()) })),
})
