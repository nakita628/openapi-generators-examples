import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CriticSchema = v.partial(
  v.object({
    bio: v.string(),
    display_name: v.string(),
    multimedia: v.partial(
      v.object({
        resource: v.partial(
          v.object({
            credit: v.string(),
            height: v.pipe(v.number(), v.integer()),
            src: v.string(),
            type: v.string(),
            width: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
    seo_name: v.string(),
    sort_name: v.string(),
    status: v.string(),
  }),
)

export type Critic = v.InferOutput<typeof CriticSchema>

export const MovieSchema = v.partial(
  v.object({
    byline: v.string(),
    critics_pick: v.pipe(v.number(), v.integer()),
    date_updated: v.string(),
    display_title: v.string(),
    headline: v.string(),
    link: v.partial(
      v.object({ suggested_link_text: v.string(), type: v.string(), url: v.string() }),
    ),
    mpaa_rating: v.string(),
    multimedia: v.partial(
      v.object({
        resource: v.partial(
          v.object({
            height: v.pipe(v.number(), v.integer()),
            src: v.string(),
            type: v.string(),
            width: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
    opening_date: v.string(),
    publication_date: v.string(),
    summary_short: v.string(),
  }),
)

export type Movie = v.InferOutput<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getCriticsResourceTypeJsonHandler = defineHandler({
  param: v.object({ 'resource-type': v.string() }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(CriticSchema),
      status: v.string(),
    }),
  ),
})

export const getReviewsSearchJsonHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    'critics-pick': v.optional(v.picklist(['Y', 'N'])),
    reviewer: v.optional(v.string()),
    'publication-date': v.optional(v.string()),
    'opening-date': v.optional(v.string()),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    order: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(MovieSchema),
      status: v.string(),
    }),
  ),
})

export const getReviewsResourceTypeJsonHandler = defineHandler({
  param: v.object({ 'resource-type': v.picklist(['all', 'picks']) }),
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    order: v.optional(
      v.picklist(['by-title', 'by-publication-date', 'by-opening-date']),
      'by-publication-date',
    ),
  }),
  response: v.partial(
    v.object({
      copyright: v.string(),
      num_results: v.pipe(v.number(), v.integer()),
      results: v.array(MovieSchema),
      status: v.string(),
    }),
  ),
})
