import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CoreReadyToPaySchema, ResourceIdSchema } from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
  tbValidator('json', CoreReadyToPaySchema),
  (c) => { throw new Error('Not implemented') },
)
