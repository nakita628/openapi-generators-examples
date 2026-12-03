import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postHandler = defineHandler({
  json: v.partial(
    v.object({
      id: v.string(),
      propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
      propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    }),
  ),
  response: v.partial(
    v.object({
      id: v.string(),
      propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
      propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
    }),
  ),
})
