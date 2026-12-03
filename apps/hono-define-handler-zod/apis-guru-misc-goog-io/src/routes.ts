import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = z.object({ query: z.string(), website: z.string() })

export type SerpData = z.infer<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}

export const getHandler = defineHandler({
  response: z.object({ status: z.boolean().exactOptional() }),
})

export const getV1CrawlQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z.object({
    answer: z.string().exactOptional(),
    results: z.array(z.string()).exactOptional(),
    total: z.string().exactOptional(),
  }),
})

export const getV1ImagesQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z.object({
    answers: z.array(z.string()).exactOptional(),
    image_results: z
      .array(
        z.object({
          image: z
            .object({ alt: z.string().exactOptional(), src: z.string().exactOptional() })
            .exactOptional(),
          link: z
            .object({
              domain: z.string().exactOptional(),
              href: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    results: z.array(z.object({})).exactOptional(),
    total: z.int().exactOptional(),
  }),
})

export const getV1NewsQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z.object({
    entries: z
      .array(
        z.object({
          guidislink: z.string().exactOptional(),
          id: z.string().exactOptional(),
          link: z.string().exactOptional(),
          links: z.string().exactOptional(),
          published: z.string().exactOptional(),
          published_parsed: z.string().exactOptional(),
          source: z.string().exactOptional(),
          sub_articles: z.string().exactOptional(),
          summary: z.string().exactOptional(),
          summary_detail: z.string().exactOptional(),
          title: z.string().exactOptional(),
          title_detail: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    feed: z
      .object({
        generator: z.string().exactOptional(),
        generator_detail: z.string().exactOptional(),
        language: z.string().exactOptional(),
        link: z.string().exactOptional(),
        links: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        publisher_detail: z.string().exactOptional(),
        rights: z.string().exactOptional(),
        rights_detail: z.string().exactOptional(),
        subtitle: z.string().exactOptional(),
        subtitle_detail: z.string().exactOptional(),
        title: z.string().exactOptional(),
        updated: z.string().exactOptional(),
        updated_parsed: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV1SearchQueryHandler = defineHandler({
  param: z.object({ query: z.string() }),
  response: z
    .object({
      answer: z.string().exactOptional(),
      results: z
        .array(
          z.object({
            description: z.string().exactOptional(),
            link: z.string().exactOptional(),
            title: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
      total: z.string().exactOptional(),
    })
    .meta({ description: 'results' }),
})

export const postV1SerpIndexHandler = defineHandler({
  json: SerpDataSchema,
  response: z.object({
    position: z.int().exactOptional(),
    query: z.string().exactOptional(),
    searched_results: z.int().exactOptional(),
    website: z.string().exactOptional(),
  }),
})
