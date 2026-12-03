import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { InferenceRequestSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/health/live', (c) => { throw new Error('Not implemented') })
  .get('/v2/health/ready', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    tbValidator('param', Type.Object({ MODEL_NAME: Type.String(), MODEL_VERSION: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    tbValidator('param', Type.Object({ MODEL_NAME: Type.String(), MODEL_VERSION: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    tbValidator('param', Type.Object({ MODEL_NAME: Type.String(), MODEL_VERSION: Type.String() })),
    tbValidator('json', InferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
