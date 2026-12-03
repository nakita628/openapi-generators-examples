import { Hono } from 'hono'
import { putVmNmiHandler } from '../routes'

export const vmNmiHandler = new Hono().put(
  '/vm.nmi',
  putVmNmiHandler(async (c) => { throw new Error('Not implemented') }),
)
