import { Hono } from 'hono'
import { postAnswerHandler } from '../routes'

export const answerHandler = new Hono().post(
  '/answer',
  postAnswerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
