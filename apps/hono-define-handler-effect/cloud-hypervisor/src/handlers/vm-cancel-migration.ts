import { Hono } from 'hono'
import { putVmCancelMigrationHandler } from '../routes'

export const vmCancelMigrationHandler = new Hono().put(
  '/vm.cancel-migration',
  putVmCancelMigrationHandler(async (c) => { throw new Error('Not implemented') }),
)
