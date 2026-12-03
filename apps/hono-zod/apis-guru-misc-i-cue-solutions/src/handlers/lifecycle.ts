import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LifecycleManyToOneRequestSchema, LifecycleOneToOneRequestSchema } from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', LifecycleManyToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    sValidator('header', z.object({ token: z.string().exactOptional() })),
    sValidator('json', LifecycleOneToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
