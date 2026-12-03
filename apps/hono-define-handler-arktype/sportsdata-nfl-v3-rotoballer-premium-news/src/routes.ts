import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

export type News = typeof NewsSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatRotoBallerPremiumNewsHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatRotoBallerPremiumNewsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", date: 'string' })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatRotoBallerPremiumNewsByPlayerIDPlayeridHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", playerid: 'string' })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatRotoBallerPremiumNewsByTeamTeamHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", team: 'string' })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})
