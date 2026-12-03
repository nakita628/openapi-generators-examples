import { Hono } from 'hono'
import { postOauth2ApiV1TokenHandler } from '../routes'

export const oauth2Handler = new Hono().post(
  '/oauth2/api/v1/token',
  postOauth2ApiV1TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
