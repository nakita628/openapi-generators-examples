import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CoreReadyToPaySchema, ResourceIdSchema } from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  sValidator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
  sValidator('json', CoreReadyToPaySchema),
  (c) => { throw new Error('Not implemented') },
)
