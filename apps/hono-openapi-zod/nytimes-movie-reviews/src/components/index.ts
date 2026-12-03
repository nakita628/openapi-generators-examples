import * as z from 'zod'

export const CriticSchema = z
  .object({
    bio: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    multimedia: z
      .object({
        resource: z
          .object({
            credit: z.string().exactOptional(),
            height: z.int().exactOptional(),
            src: z.string().exactOptional(),
            type: z.string().exactOptional(),
            width: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    seo_name: z.string().exactOptional(),
    sort_name: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ ref: 'Critic' })

export type Critic = z.infer<typeof CriticSchema>

export const MovieSchema = z
  .object({
    byline: z.string().exactOptional(),
    critics_pick: z.int().exactOptional(),
    date_updated: z.string().exactOptional(),
    display_title: z.string().exactOptional(),
    headline: z.string().exactOptional(),
    link: z
      .object({
        suggested_link_text: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.string().exactOptional(),
      })
      .exactOptional(),
    mpaa_rating: z.string().exactOptional(),
    multimedia: z
      .object({
        resource: z
          .object({
            height: z.int().exactOptional(),
            src: z.string().exactOptional(),
            type: z.string().exactOptional(),
            width: z.int().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    opening_date: z.string().exactOptional(),
    publication_date: z.string().exactOptional(),
    summary_short: z.string().exactOptional(),
  })
  .meta({ ref: 'Movie' })

export type Movie = z.infer<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
