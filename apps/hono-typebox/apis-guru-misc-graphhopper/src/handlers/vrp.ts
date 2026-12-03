import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RequestSchema } from '../components'

export const vrpHandler = new Hono()
  .post('/vrp', tbValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/vrp/optimize', tbValidator('json', RequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/vrp/solution/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
