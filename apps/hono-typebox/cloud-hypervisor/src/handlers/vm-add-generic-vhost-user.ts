import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GenericVhostUserConfigSchema } from '../components'

export const vmAddGenericVhostUserHandler = new Hono().put(
  '/vm.add-generic-vhost-user',
  tbValidator('json', GenericVhostUserConfigSchema),
  (c) => { throw new Error('Not implemented') },
)
