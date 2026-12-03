import { Hono } from 'hono'
import { postDefaultVocabularySummaryInstanceIdHandler } from '../routes'

export const defaultVocabularySummaryHandler = new Hono().post(
  '/default-vocabulary-summary/:InstanceId',
  postDefaultVocabularySummaryInstanceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
