import { Hono } from 'hono'
import { putVmCreateHandler } from '../routes'

export const vmCreateHandler = new Hono().put(
  '/vm.create',
  putVmCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
