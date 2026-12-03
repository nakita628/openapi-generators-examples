import { Hono } from 'hono'
import { getQuestionsHandler, postQuestionsHandler } from '../routes'

export const questionsHandler = new Hono()
  .get(
    '/questions',
    getQuestionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/questions',
    postQuestionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
