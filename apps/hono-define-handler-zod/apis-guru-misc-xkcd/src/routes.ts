import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ComicSchema = z.object({
  alt: z.string().exactOptional(),
  day: z.string().exactOptional(),
  img: z.string().exactOptional(),
  link: z.string().exactOptional(),
  month: z.string().exactOptional(),
  news: z.string().exactOptional(),
  num: z.number().exactOptional(),
  safe_title: z.string().exactOptional(),
  title: z.string().exactOptional(),
  transcript: z.string().exactOptional(),
  year: z.string().exactOptional(),
})

export type Comic = z.infer<typeof ComicSchema>

export const getInfo0JsonHandler = defineHandler({})

export const getComicIdInfo0JsonHandler = defineHandler({
  param: z.object({
    comicId: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})
