import { Hono } from 'hono'
import { postPutFeedbackHandler } from '../routes'

export const putFeedbackHandler = new Hono().post(
  '/PutFeedback',
  postPutFeedbackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
