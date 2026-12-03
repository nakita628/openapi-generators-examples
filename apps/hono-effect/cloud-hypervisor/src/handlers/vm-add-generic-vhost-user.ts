import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GenericVhostUserConfigSchema } from '../components'

export const vmAddGenericVhostUserHandler = new Hono().put(
  '/vm.add-generic-vhost-user',
  sValidator('json', Schema.toStandardSchemaV1(GenericVhostUserConfigSchema)),
  (c) => { throw new Error('Not implemented') },
)
