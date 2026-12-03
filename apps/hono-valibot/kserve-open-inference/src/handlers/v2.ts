import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InferenceRequestSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/health/live', (c) => { throw new Error('Not implemented') })
  .get('/v2/health/ready', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    sValidator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    sValidator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    sValidator('param', v.object({ MODEL_NAME: v.string(), MODEL_VERSION: v.string() })),
    sValidator('json', InferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
