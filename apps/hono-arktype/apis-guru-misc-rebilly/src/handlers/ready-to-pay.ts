import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CoreReadyToPaySchema, ResourceIdSchema } from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
  sValidator('json', CoreReadyToPaySchema),
  (c) => { throw new Error('Not implemented') },
)
