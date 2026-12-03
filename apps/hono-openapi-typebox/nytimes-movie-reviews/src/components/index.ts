import { Type, type Static } from 'typebox'

export const CriticSchema = Type.Object(
  {
    bio: Type.Optional(Type.String()),
    display_name: Type.Optional(Type.String()),
    multimedia: Type.Optional(
      Type.Object({
        resource: Type.Optional(
          Type.Object({
            credit: Type.Optional(Type.String()),
            height: Type.Optional(Type.Integer()),
            src: Type.Optional(Type.String()),
            type: Type.Optional(Type.String()),
            width: Type.Optional(Type.Integer()),
          }),
        ),
      }),
    ),
    seo_name: Type.Optional(Type.String()),
    sort_name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'Critic' },
)

export type Critic = Static<typeof CriticSchema>

export const MovieSchema = Type.Object(
  {
    byline: Type.Optional(Type.String()),
    critics_pick: Type.Optional(Type.Integer()),
    date_updated: Type.Optional(Type.String()),
    display_title: Type.Optional(Type.String()),
    headline: Type.Optional(Type.String()),
    link: Type.Optional(
      Type.Object({
        suggested_link_text: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
    mpaa_rating: Type.Optional(Type.String()),
    multimedia: Type.Optional(
      Type.Object({
        resource: Type.Optional(
          Type.Object({
            height: Type.Optional(Type.Integer()),
            src: Type.Optional(Type.String()),
            type: Type.Optional(Type.String()),
            width: Type.Optional(Type.Integer()),
          }),
        ),
      }),
    ),
    opening_date: Type.Optional(Type.String()),
    publication_date: Type.Optional(Type.String()),
    summary_short: Type.Optional(Type.String()),
  },
  { ref: 'Movie' },
)

export type Movie = Static<typeof MovieSchema>

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
