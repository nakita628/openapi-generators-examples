import { Hono } from 'hono'
import { postDocumentsAnswerQuestionHandler } from '../routes'

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  postDocumentsAnswerQuestionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
