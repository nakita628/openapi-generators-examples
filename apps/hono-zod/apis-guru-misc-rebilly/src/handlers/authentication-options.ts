import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuthenticationOptionsSchema, ResourceIdSchema } from '../components'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication-options',
    sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    sValidator('json', AuthenticationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
