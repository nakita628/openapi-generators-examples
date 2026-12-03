import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const postAnythingImagePngHandler = defineHandler({})

export const putAnythingMultipartFormdataHandler = defineHandler({
  form: v.partial(
    v.object({
      filename: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.file()),
      ),
    }),
  ),
})

export const postAnythingMultipartFormdataHandler = defineHandler({
  form: v.partial(
    v.object({
      orderId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      documentFile: v.file(),
    }),
  ),
})
