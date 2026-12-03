import { Hono } from 'hono'
import { postSignInTokensHandler, postSignInTokensSignInTokenIdRevokeHandler } from '../routes'

export const signInTokensHandler = new Hono()
  .post(
    '/sign_in_tokens',
    postSignInTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sign_in_tokens/:sign_in_token_id/revoke',
    postSignInTokensSignInTokenIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
