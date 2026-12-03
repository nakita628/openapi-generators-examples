import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const putFormPrimitiveHandler = defineHandler({
  form: v.partial(
    v.object({
      primitive: v.string(),
      array: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      object: v.partial(v.object({ foo: v.string(), bar: v.string() })),
    }),
  ),
})
