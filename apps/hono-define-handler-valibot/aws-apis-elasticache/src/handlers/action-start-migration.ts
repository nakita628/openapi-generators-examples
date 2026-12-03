import { Hono } from 'hono'
import { getActionStartMigrationHandler, postActionStartMigrationHandler } from '../routes'

export const actionStartMigrationHandler = new Hono()
  .get(
    '/#Action=StartMigration',
    getActionStartMigrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=StartMigration',
    postActionStartMigrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
