import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CoreReadyToPaySchema, ResourceIdSchema } from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  sValidator('header', v.partial(v.object({ 'organization-id': ResourceIdSchema }))),
  sValidator('json', CoreReadyToPaySchema),
  (c) => { throw new Error('Not implemented') },
)
