import { Hono } from 'hono'
import { postListprincipalsHandler } from '../routes'

export const listprincipalsHandler = new Hono().post(
  '/listprincipals',
  postListprincipalsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
