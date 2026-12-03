import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageUrlSchema } from '../components'

export const readHandler = new Hono()
  .post('/read/core/asyncBatchAnalyze', tbValidator('json', ImageUrlSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/read/operations/:operationId',
    tbValidator('param', Type.Object({ operationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
