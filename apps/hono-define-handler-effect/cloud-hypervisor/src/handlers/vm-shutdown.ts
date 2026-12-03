import { Hono } from 'hono'
import { putVmShutdownHandler } from '../routes'

export const vmShutdownHandler = new Hono().put(
  '/vm.shutdown',
  putVmShutdownHandler(async (c) => { throw new Error('Not implemented') }),
)
