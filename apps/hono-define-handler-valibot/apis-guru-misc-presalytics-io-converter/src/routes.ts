import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postSvgconvertHandler = defineHandler({
  form: v.partial(v.object({ file: v.file() })),
  response: v.partial(v.object({ blob_name: v.string(), blob_url: v.string() })),
})
