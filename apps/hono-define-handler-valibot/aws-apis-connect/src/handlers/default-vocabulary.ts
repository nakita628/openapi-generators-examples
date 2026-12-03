import { Hono } from 'hono'
import { putDefaultVocabularyInstanceIdLanguageCodeHandler } from '../routes'

export const defaultVocabularyHandler = new Hono().put(
  '/default-vocabulary/:InstanceId/:LanguageCode',
  putDefaultVocabularyInstanceIdLanguageCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
