import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ConvertVisitorRequestSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
} from '../components'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    sValidator('query', type({ user_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', UpdateVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', ConvertVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
