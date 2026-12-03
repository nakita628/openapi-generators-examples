import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuthenticationOptionsSchema, ResourceIdSchema } from '../components'

export const authenticationOptionsHandler = new Hono()
  .get(
    '/authentication-options',
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication-options',
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator('json', AuthenticationOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
