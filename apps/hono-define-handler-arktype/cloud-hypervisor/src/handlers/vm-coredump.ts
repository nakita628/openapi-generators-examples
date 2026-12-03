import { Hono } from 'hono'
import { putVmCoredumpHandler } from '../routes'

export const vmCoredumpHandler = new Hono().put(
  '/vm.coredump',
  putVmCoredumpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
