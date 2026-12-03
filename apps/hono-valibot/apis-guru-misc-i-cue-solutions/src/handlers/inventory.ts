import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inventoryHandler = new Hono()
  .post(
    '/inventory/amazon-ipi',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/caryying-cost',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/eoq',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/fill-rate',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/financial-imapct-forecast-accuracy',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/inventory-turnover',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/ltd',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/moq',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/optimal-service-level',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/reorder-point',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/safety-stock',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/service-level',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inventory/turns',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
