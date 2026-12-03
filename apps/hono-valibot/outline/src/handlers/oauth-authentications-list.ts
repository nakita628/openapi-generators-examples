import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaginationSchema } from '../components'

export const oauthAuthenticationsListHandler = new Hono().post(
  '/oauthAuthentications.list',
  sValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
