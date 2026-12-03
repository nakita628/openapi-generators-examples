import { Hono } from 'hono'
import { getWellKnownChangePasswordHandler, getWellKnownOryWebauthnJsHandler } from '../routes'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/change-password',
    getWellKnownChangePasswordHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/.well-known/ory/webauthn.js',
    getWellKnownOryWebauthnJsHandler(async (c) => { throw new Error('Not implemented') }),
  )
