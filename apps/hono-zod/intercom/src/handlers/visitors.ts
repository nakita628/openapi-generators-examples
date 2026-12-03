import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ConvertVisitorRequestSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
} from '../components'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    sValidator('query', z.object({ user_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', UpdateVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', ConvertVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
