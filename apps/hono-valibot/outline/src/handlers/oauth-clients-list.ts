import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaginationSchema } from '../components'

export const oauthClientsListHandler = new Hono().post(
  '/oauthClients.list',
  sValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
