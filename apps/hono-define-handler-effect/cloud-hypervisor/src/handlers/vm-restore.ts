import { Hono } from 'hono'
import { putVmRestoreHandler } from '../routes'

export const vmRestoreHandler = new Hono().put(
  '/vm.restore',
  putVmRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
