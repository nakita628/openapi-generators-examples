import { Hono } from 'hono'
import { postValidateEmailHandler } from '../routes'

export const validateEmailHandler = new Hono().post(
  '/ValidateEmail',
  postValidateEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
