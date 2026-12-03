import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LifecycleManyToOneRequestSchema, LifecycleOneToOneRequestSchema } from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', LifecycleManyToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    sValidator('header', type({ 'token?': 'string' })),
    sValidator('json', LifecycleOneToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
