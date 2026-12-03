import { Hono } from 'hono'
import { postAnswerShippingQueryHandler } from '../routes'

export const answerShippingQueryHandler = new Hono().post(
  '/answerShippingQuery',
  postAnswerShippingQueryHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
