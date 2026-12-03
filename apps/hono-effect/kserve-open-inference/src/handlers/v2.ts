import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InferenceRequestSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/health/live', (c) => { throw new Error('Not implemented') })
  .get('/v2/health/ready', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/ready',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/models/$:MODEL_NAME/versions/$:MODEL_VERSION/infer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ MODEL_NAME: Schema.String, MODEL_VERSION: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InferenceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
