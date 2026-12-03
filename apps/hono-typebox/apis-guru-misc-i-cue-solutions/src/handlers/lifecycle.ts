import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LifecycleManyToOneRequestSchema, LifecycleOneToOneRequestSchema } from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', LifecycleManyToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
    tbValidator('json', LifecycleOneToOneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
