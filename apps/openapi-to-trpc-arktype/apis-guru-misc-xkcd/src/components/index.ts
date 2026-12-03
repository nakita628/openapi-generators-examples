import { type } from 'arktype'

export const ComicSchema = type({
  'alt?': 'string',
  'day?': 'string',
  'img?': 'string',
  'link?': 'string',
  'month?': 'string',
  'news?': 'string',
  'num?': 'number',
  'safe_title?': 'string',
  'title?': 'string',
  'transcript?': 'string',
  'year?': 'string',
})

export type ComicSchema = typeof ComicSchema.infer
