import { Hono } from 'hono'
import { postLifecycleManyToOneHandler, postLifecycleOneToOneHandler } from '../routes'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    postLifecycleManyToOneHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lifecycle/one-to-one',
    postLifecycleOneToOneHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
