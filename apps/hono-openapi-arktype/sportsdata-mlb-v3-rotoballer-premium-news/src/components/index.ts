import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NewsSchema = type({
  'Author?': 'string | null',
  'Categories?': 'string | null',
  'Content?': 'string | null',
  'NewsID?': 'number.integer',
  'OriginalSource?': 'string | null',
  'OriginalSourceUrl?': 'string | null',
  'PlayerID?': 'number.integer | null',
  'PlayerID2?': 'number.integer | null',
  'Source?': 'string | null',
  'Team?': 'string | null',
  'Team2?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TeamID2?': 'number.integer | null',
  'TermsOfUse?': 'string | null',
  'TimeAgo?': 'string | null',
  'Title?': 'string | null',
  'Updated?': 'string | null',
  'Url?': 'string | null',
}).configure({ ref: 'News' })

export type News = typeof NewsSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
