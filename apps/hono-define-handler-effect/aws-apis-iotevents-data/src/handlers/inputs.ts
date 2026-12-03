import { Hono } from 'hono'
import { postInputsMessagesHandler } from '../routes'

export const inputsHandler = new Hono().post(
  '/inputs/messages',
  postInputsMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
