import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntercomVersionSchema } from '../components'

export const subscriptionTypesHandler = new Hono()
  .get(
    '/subscription_types',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription_types/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
