import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InferenceRequestSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/health/live', (c) => { throw new Error('Not implemented') })
  .get('/v2/health/ready', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    sValidator('param', z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    sValidator('param', z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    sValidator('param', z.object({ MODEL_NAME: z.string(), MODEL_VERSION: z.string() })),
    sValidator('json', InferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
