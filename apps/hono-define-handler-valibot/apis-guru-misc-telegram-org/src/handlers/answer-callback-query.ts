import { Hono } from 'hono'
import { postAnswerCallbackQueryHandler } from '../routes'

export const answerCallbackQueryHandler = new Hono().post(
  '/answerCallbackQuery',
  postAnswerCallbackQueryHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
