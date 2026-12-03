import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LifecycleManyToOneRequestSchema, LifecycleOneToOneRequestSchema } from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', LifecycleManyToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    sValidator('header', v.partial(v.object({ token: v.string() }))),
    sValidator('json', LifecycleOneToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
