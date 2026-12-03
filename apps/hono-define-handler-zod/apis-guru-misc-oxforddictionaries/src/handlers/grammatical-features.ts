import { Hono } from 'hono'
import { getGrammaticalFeaturesSourceLanguageHandler } from '../routes'

export const grammaticalFeaturesHandler = new Hono().get(
  '/grammaticalFeatures/:source_language',
  getGrammaticalFeaturesSourceLanguageHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
