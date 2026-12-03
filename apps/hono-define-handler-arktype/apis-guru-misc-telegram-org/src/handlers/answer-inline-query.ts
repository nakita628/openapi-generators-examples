import { Hono } from 'hono'
import { postAnswerInlineQueryHandler } from '../routes'

export const answerInlineQueryHandler = new Hono().post(
  '/answerInlineQuery',
  postAnswerInlineQueryHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
