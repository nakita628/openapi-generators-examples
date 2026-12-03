import { Hono } from 'hono'
import { postRemotesPushE2eeRegisterHandler } from '../routes'

export const remotesHandler = new Hono().post(
  '/remotes/push/e2ee/register',
  postRemotesPushE2eeRegisterHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
