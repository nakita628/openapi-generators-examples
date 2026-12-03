import { Hono } from 'hono'
import { postVocabularySummaryInstanceIdHandler } from '../routes'

export const vocabularySummaryHandler = new Hono().post(
  '/vocabulary-summary/:InstanceId',
  postVocabularySummaryInstanceIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
)
