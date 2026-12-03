import { Hono } from 'hono'
import { putVmAddVdpaHandler } from '../routes'

export const vmAddVdpaHandler = new Hono().put(
  '/vm.add-vdpa',
  putVmAddVdpaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
