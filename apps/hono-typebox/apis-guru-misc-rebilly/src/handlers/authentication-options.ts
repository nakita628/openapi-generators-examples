import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuthenticationOptionsSchema, ResourceIdSchema } from '../components'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication-options',
    tbValidator('header', Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    tbValidator('json', AuthenticationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
