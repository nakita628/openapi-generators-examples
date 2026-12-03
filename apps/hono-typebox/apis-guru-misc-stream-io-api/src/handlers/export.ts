import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ExportUsersRequestSchema } from '../components'

export const exportHandler = new Hono().post(
  '/export/users',
  tbValidator('json', ExportUsersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
