import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExportUsersRequestSchema } from '../components'

export const exportHandler = new Hono().post(
  '/export/users',
  sValidator('json', Schema.toStandardSchemaV1(ExportUsersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
