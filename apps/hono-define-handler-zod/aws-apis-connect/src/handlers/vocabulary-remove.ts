import { Hono } from 'hono'
import { postVocabularyRemoveInstanceIdVocabularyIdHandler } from '../routes'

export const vocabularyRemoveHandler = new Hono().post(
  '/vocabulary-remove/:InstanceId/:VocabularyId',
  postVocabularyRemoveInstanceIdVocabularyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
