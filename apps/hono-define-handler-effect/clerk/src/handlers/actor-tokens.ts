import { Hono } from 'hono'
import { postActorTokensHandler, postActorTokensActorTokenIdRevokeHandler } from '../routes'

export const actorTokensHandler = new Hono()
  .post(
    '/actor_tokens',
    postActorTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actor_tokens/:actor_token_id/revoke',
    postActorTokensActorTokenIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
