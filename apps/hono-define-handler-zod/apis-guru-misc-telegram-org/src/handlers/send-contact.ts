import { Hono } from 'hono'
import { postSendContactHandler } from '../routes'

export const sendContactHandler = new Hono().post(
  '/sendContact',
  postSendContactHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
