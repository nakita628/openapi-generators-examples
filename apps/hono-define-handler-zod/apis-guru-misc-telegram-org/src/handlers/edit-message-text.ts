import { Hono } from 'hono'
import { postEditMessageTextHandler } from '../routes'

export const editMessageTextHandler = new Hono().post(
  '/editMessageText',
  postEditMessageTextHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
