import { Hono } from 'hono'
import { putVmResizeZoneHandler } from '../routes'

export const vmResizeZoneHandler = new Hono().put(
  '/vm.resize-zone',
  putVmResizeZoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
