import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ValidationErrorSchema = v.object({
  loc: v.array(v.string()),
  msg: v.string(),
  type: v.string(),
})

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.partial(
  v.object({ detail: v.array(ValidationErrorSchema) }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = v.object({ query: v.string(), website: v.string() })

export type SerpData = v.InferOutput<typeof SerpDataSchema>

export const ApikeySecurityScheme = {
  description:
    'You can view and manage your API keys in the [Dashboard](https://goog.io/dashboard)',
  in: 'header',
  name: 'apikey',
  type: 'apiKey',
}

export const getHandler = defineHandler({ response: v.partial(v.object({ status: v.boolean() })) })

export const getV1CrawlQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  response: v.partial(
    v.object({ answer: v.string(), results: v.array(v.string()), total: v.string() }),
  ),
})

export const getV1ImagesQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  response: v.partial(
    v.object({
      answers: v.array(v.string()),
      image_results: v.array(
        v.partial(
          v.object({
            image: v.partial(v.object({ alt: v.string(), src: v.string() })),
            link: v.partial(v.object({ domain: v.string(), href: v.string(), title: v.string() })),
          }),
        ),
      ),
      results: v.array(v.object({})),
      total: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getV1NewsQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  response: v.partial(
    v.object({
      entries: v.array(
        v.partial(
          v.object({
            guidislink: v.string(),
            id: v.string(),
            link: v.string(),
            links: v.string(),
            published: v.string(),
            published_parsed: v.string(),
            source: v.string(),
            sub_articles: v.string(),
            summary: v.string(),
            summary_detail: v.string(),
            title: v.string(),
            title_detail: v.string(),
          }),
        ),
      ),
      feed: v.partial(
        v.object({
          generator: v.string(),
          generator_detail: v.string(),
          language: v.string(),
          link: v.string(),
          links: v.string(),
          publisher: v.string(),
          publisher_detail: v.string(),
          rights: v.string(),
          rights_detail: v.string(),
          subtitle: v.string(),
          subtitle_detail: v.string(),
          title: v.string(),
          updated: v.string(),
          updated_parsed: v.string(),
        }),
      ),
    }),
  ),
})

export const getV1SearchQueryHandler = defineHandler({
  param: v.object({ query: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        answer: v.string(),
        results: v.array(
          v.partial(v.object({ description: v.string(), link: v.string(), title: v.string() })),
        ),
        total: v.string(),
      }),
    ),
    v.description('results'),
  ),
})

export const postV1SerpIndexHandler = defineHandler({
  json: SerpDataSchema,
  response: v.partial(
    v.object({
      position: v.pipe(v.number(), v.integer()),
      query: v.string(),
      searched_results: v.pipe(v.number(), v.integer()),
      website: v.string(),
    }),
  ),
})
