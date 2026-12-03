import { Hono } from 'hono'
import { postSendCodeHandler } from '../routes'

export const sendCodeHandler = new Hono().post(
  '/sendCode',
  postSendCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
