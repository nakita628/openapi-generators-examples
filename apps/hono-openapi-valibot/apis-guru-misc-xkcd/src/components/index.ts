import * as v from 'valibot'

export const ComicSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'comic' }),
)

export type Comic = v.InferOutput<typeof ComicSchema>
