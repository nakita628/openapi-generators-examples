import { type } from 'arktype'

export const PlayerInfoSchema = type({
  'Name?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
})

export type PlayerInfo = typeof PlayerInfoSchema.infer

export const ArticleSchema = type({
  'ArticleID?': 'number.integer',
  'Author?': 'string | null',
  'Content?': 'string | null',
  'Players?': type(PlayerInfoSchema).array(),
  'Source?': 'string | null',
  'TermsOfUse?': 'string | null',
  'Title?': 'string | null',
  'Updated?': 'string | null',
  'Url?': 'string | null',
})

export type Article = typeof ArticleSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
