import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ConvertVisitorRequestSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
} from '../components'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    sValidator('query', v.object({ user_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', UpdateVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', ConvertVisitorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
