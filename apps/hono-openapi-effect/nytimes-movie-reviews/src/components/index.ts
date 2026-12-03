import { Schema } from 'effect'

export const CriticSchema = Schema.Struct({
  bio: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Struct({
      resource: Schema.optionalKey(
        Schema.Struct({
          credit: Schema.optionalKey(Schema.String),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          src: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  seo_name: Schema.optionalKey(Schema.String),
  sort_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Critic' })

export type Critic = Schema.Schema.Type<typeof CriticSchema>

export const MovieSchema = Schema.Struct({
  byline: Schema.optionalKey(Schema.String),
  critics_pick: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  date_updated: Schema.optionalKey(Schema.String),
  display_title: Schema.optionalKey(Schema.String),
  headline: Schema.optionalKey(Schema.String),
  link: Schema.optionalKey(
    Schema.Struct({
      suggested_link_text: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  mpaa_rating: Schema.optionalKey(Schema.String),
  multimedia: Schema.optionalKey(
    Schema.Struct({
      resource: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          src: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  opening_date: Schema.optionalKey(Schema.String),
  publication_date: Schema.optionalKey(Schema.String),
  summary_short: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Movie' })

export type Movie = Schema.Schema.Type<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
