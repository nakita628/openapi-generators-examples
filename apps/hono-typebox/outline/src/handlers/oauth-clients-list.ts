import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaginationSchema } from '../components'

export const oauthClientsListHandler = new Hono().post(
  '/oauthClients.list',
  tbValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
