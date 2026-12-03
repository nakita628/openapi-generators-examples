import { Hono } from 'hono'
import { getEmailValidateHandler } from '../routes'

export const emailValidateHandler = new Hono().get(
  '/email-validate',
  getEmailValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
