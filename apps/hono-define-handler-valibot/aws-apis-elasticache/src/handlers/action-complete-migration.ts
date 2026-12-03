import { Hono } from 'hono'
import { getActionCompleteMigrationHandler, postActionCompleteMigrationHandler } from '../routes'

export const actionCompleteMigrationHandler = new Hono()
  .get(
    '/#Action=CompleteMigration',
    getActionCompleteMigrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CompleteMigration',
    postActionCompleteMigrationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
