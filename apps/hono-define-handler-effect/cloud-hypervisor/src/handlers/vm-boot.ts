import { Hono } from 'hono'
import { putVmBootHandler } from '../routes'

export const vmBootHandler = new Hono().put(
  '/vm.boot',
  putVmBootHandler(async (c) => { throw new Error('Not implemented') }),
)
