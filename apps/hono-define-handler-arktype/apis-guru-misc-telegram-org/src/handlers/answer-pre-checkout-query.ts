import { Hono } from 'hono'
import { postAnswerPreCheckoutQueryHandler } from '../routes'

export const answerPreCheckoutQueryHandler = new Hono().post(
  '/answerPreCheckoutQuery',
  postAnswerPreCheckoutQueryHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
