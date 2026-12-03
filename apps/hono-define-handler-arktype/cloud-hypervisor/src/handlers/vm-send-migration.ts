import { Hono } from 'hono'
import { putVmSendMigrationHandler } from '../routes'

export const vmSendMigrationHandler = new Hono().put(
  '/vm.send-migration',
  putVmSendMigrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
