import { Hono } from 'hono'
import { putVmAddFsHandler } from '../routes'

export const vmAddFsHandler = new Hono().put(
  '/vm.add-fs',
  putVmAddFsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
