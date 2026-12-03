import { Hono } from 'hono'
import { postAnswersHandler } from '../routes'

export const answersHandler = new Hono().post(
  '/answers',
  postAnswersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
