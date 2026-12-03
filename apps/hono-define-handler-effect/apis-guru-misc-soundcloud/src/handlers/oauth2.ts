import { Hono } from 'hono'
import { postOauth2TokenHandler } from '../routes'

export const oauth2Handler = new Hono().post(
  '/oauth2/token',
  postOauth2TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
