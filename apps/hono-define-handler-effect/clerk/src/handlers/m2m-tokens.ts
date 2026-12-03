import { Hono } from 'hono'
import {
  getM2mTokensHandler,
  postM2mTokensHandler,
  postM2mTokensM2mTokenIdRevokeHandler,
  postM2mTokensVerifyHandler,
} from '../routes'

export const m2mTokensHandler = new Hono()
  .get(
    '/m2m_tokens',
    getM2mTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/m2m_tokens',
    postM2mTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/m2m_tokens/:m2m_token_id/revoke',
    postM2mTokensM2mTokenIdRevokeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/m2m_tokens/verify',
    postM2mTokensVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
