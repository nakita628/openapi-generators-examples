import { Hono } from 'hono'
import { postGetFeedbackHandler } from '../routes'

export const getFeedbackHandler = new Hono().post(
  '/GetFeedback',
  postGetFeedbackHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
