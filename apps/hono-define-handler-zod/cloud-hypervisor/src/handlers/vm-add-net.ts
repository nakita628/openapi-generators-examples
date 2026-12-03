import { Hono } from 'hono'
import { putVmAddNetHandler } from '../routes'

export const vmAddNetHandler = new Hono().put(
  '/vm.add-net',
  putVmAddNetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
