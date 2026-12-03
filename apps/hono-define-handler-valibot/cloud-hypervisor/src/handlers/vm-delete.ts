import { Hono } from 'hono'
import { putVmDeleteHandler } from '../routes'

export const vmDeleteHandler = new Hono().put(
  '/vm.delete',
  putVmDeleteHandler(async (c) => { throw new Error('Not implemented') }),
)
