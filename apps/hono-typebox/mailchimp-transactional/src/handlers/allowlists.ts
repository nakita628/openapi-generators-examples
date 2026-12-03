import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  AllowlistsAddRequestSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsListRequestSchema,
} from '../components'

export const allowlistsHandler = new Hono()
  .post('/allowlists/add', tbValidator('json', AllowlistsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/allowlists/list', tbValidator('json', AllowlistsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/allowlists/delete', tbValidator('json', AllowlistsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
