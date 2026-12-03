import { Hono } from 'hono'
import { putVmResizeHandler } from '../routes'

export const vmResizeHandler = new Hono().put(
  '/vm.resize',
  putVmResizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
