import { Hono } from 'hono'
import { putVmAddDiskHandler } from '../routes'

export const vmAddDiskHandler = new Hono().put(
  '/vm.add-disk',
  putVmAddDiskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
