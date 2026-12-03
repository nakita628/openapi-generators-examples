import { Hono } from 'hono'
import { putVmResizeDiskHandler } from '../routes'

export const vmResizeDiskHandler = new Hono().put(
  '/vm.resize-disk',
  putVmResizeDiskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
