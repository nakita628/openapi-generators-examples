import * as v from 'valibot'

export const CriticSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Critic' }),
)

export type Critic = v.InferOutput<typeof CriticSchema>

export const MovieSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Movie' }),
)

export type Movie = v.InferOutput<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
