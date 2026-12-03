import * as z from 'zod'

export const ComicSchema = z
  .object({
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
  .meta({ ref: 'comic' })

export type Comic = z.infer<typeof ComicSchema>
