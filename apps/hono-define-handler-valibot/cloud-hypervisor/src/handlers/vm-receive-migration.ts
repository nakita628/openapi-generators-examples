import { Hono } from 'hono'
import { putVmReceiveMigrationHandler } from '../routes'

export const vmReceiveMigrationHandler = new Hono().put(
  '/vm.receive-migration',
  putVmReceiveMigrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
