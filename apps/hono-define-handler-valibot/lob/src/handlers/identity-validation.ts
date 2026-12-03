import { Hono } from 'hono'
import { postIdentityValidationHandler } from '../routes'

export const identityValidationHandler = new Hono().post(
  '/identity_validation',
  postIdentityValidationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
