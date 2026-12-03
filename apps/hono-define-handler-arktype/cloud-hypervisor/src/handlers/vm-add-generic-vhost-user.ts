import { Hono } from 'hono'
import { putVmAddGenericVhostUserHandler } from '../routes'

export const vmAddGenericVhostUserHandler = new Hono().put(
  '/vm.add-generic-vhost-user',
  putVmAddGenericVhostUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
