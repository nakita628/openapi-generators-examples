import { Hono } from 'hono'
import {
  postVocabularyInstanceIdHandler,
  getVocabularyInstanceIdVocabularyIdHandler,
} from '../routes'

export const vocabularyHandler = new Hono()
  .post(
    '/vocabulary/:InstanceId',
    postVocabularyInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vocabulary/:InstanceId/:VocabularyId',
    getVocabularyInstanceIdVocabularyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
