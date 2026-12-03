import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaginationSchema } from '../components'

export const oauthAuthenticationsListHandler = new Hono().post(
  '/oauthAuthentications.list',
  tbValidator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
