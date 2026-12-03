import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postAnythingImagePngHandler = defineHandler({})

export const putAnythingMultipartFormdataHandler = defineHandler({
  form: z.object({
    filename: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .exactOptional(),
  }),
})

export const postAnythingMultipartFormdataHandler = defineHandler({
  form: z.object({
    orderId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    documentFile: z.file().exactOptional(),
  }),
})
