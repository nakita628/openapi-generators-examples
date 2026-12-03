import { Hono } from 'hono'
import { postAccountNameValidationHandler } from '../routes'

export const accountNameValidationHandler = new Hono().post(
  '/account-name-validation',
  postAccountNameValidationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
