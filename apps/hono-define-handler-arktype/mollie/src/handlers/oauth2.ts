import { Hono } from 'hono'
import { postOauth2TokensHandler, deleteOauth2TokensHandler } from '../routes'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    postOauth2TokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth2/tokens',
    deleteOauth2TokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
