import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const putFormPrimitiveHandler = defineHandler({
  form: z.object({
    primitive: z.string().exactOptional(),
    array: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    object: z
      .object({ foo: z.string().exactOptional(), bar: z.string().exactOptional() })
      .exactOptional(),
  }),
})
