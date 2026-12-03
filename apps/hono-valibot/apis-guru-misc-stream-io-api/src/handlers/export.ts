import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ExportUsersRequestSchema } from '../components'

export const exportHandler = new Hono().post(
  '/export/users',
  sValidator('json', ExportUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
