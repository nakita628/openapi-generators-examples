import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  AllowlistsAddRequestSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsListRequestSchema,
} from '../components'

export const allowlistsHandler = new Hono()
  .post('/allowlists/add', sValidator('json', AllowlistsAddRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/allowlists/list', sValidator('json', AllowlistsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/allowlists/delete', sValidator('json', AllowlistsDeleteRequestSchema), (c) => { throw new Error('Not implemented') })
