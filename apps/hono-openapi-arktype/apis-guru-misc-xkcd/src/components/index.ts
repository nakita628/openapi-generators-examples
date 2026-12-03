import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'comic' })

export type Comic = typeof ComicSchema.infer
