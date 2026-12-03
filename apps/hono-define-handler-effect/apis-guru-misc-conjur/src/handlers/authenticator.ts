import { Hono } from 'hono'
import {
  patchAuthenticatorAccountHandler,
  patchAuthenticatorServiceIdAccountHandler,
  getAuthenticatorServiceIdAccountStatusHandler,
} from '../routes'

export const authenticatorHandler = new Hono()
  .patch(
    '/:authenticator/:account',
    patchAuthenticatorAccountHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/:authenticator/:service_id/:account',
    patchAuthenticatorServiceIdAccountHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:authenticator/:service_id/:account/status',
    getAuthenticatorServiceIdAccountStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
