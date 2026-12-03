import { Hono } from 'hono'
import { putVmmShutdownHandler } from '../routes'

export const vmmShutdownHandler = new Hono().put(
  '/vmm.shutdown',
  putVmmShutdownHandler(async (c) => { throw new Error('Not implemented') }),
)
