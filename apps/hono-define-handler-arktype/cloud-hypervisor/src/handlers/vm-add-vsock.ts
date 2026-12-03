import { Hono } from 'hono'
import { putVmAddVsockHandler } from '../routes'

export const vmAddVsockHandler = new Hono().put(
  '/vm.add-vsock',
  putVmAddVsockHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
