import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ImageUrlSchema } from '../components'

export const readHandler = new Hono()
  .post('/read/core/asyncBatchAnalyze', sValidator('json', ImageUrlSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/read/operations/:operationId',
    sValidator('param', z.object({ operationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
