import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ComicSchema = v.partial(
  v.object({
    alt: v.string(),
    day: v.string(),
    img: v.string(),
    link: v.string(),
    month: v.string(),
    news: v.string(),
    num: v.number(),
    safe_title: v.string(),
    title: v.string(),
    transcript: v.string(),
    year: v.string(),
  }),
)

export type Comic = v.InferOutput<typeof ComicSchema>

export const getInfo0JsonHandler = defineHandler({})

export const getComicIdInfo0JsonHandler = defineHandler({
  param: v.object({
    comicId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})
