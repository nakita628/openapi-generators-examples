import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CriticSchema = type({
  'bio?': 'string',
  'display_name?': 'string',
  'multimedia?': type({
    'resource?': type({
      'credit?': 'string',
      'height?': 'number.integer',
      'src?': 'string',
      'type?': 'string',
      'width?': 'number.integer',
    }),
  }),
  'seo_name?': 'string',
  'sort_name?': 'string',
  'status?': 'string',
}).configure({ ref: 'Critic' })

export type Critic = typeof CriticSchema.infer

export const MovieSchema = type({
  'byline?': 'string',
  'critics_pick?': 'number.integer',
  'date_updated?': 'string',
  'display_title?': 'string',
  'headline?': 'string',
  'link?': type({ 'suggested_link_text?': 'string', 'type?': 'string', 'url?': 'string' }),
  'mpaa_rating?': 'string',
  'multimedia?': type({
    'resource?': type({
      'height?': 'number.integer',
      'src?': 'string',
      'type?': 'string',
      'width?': 'number.integer',
    }),
  }),
  'opening_date?': 'string',
  'publication_date?': 'string',
  'summary_short?': 'string',
}).configure({ ref: 'Movie' })

export type Movie = typeof MovieSchema.infer

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
