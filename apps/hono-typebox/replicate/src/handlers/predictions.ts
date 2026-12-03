import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SchemasVersionPredictionRequestSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    tbValidator(
      'query',
      Type.Object({
        created_after: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-01-01T00:00:00Z'] }),
        ),
        created_before: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-02-01T00:00:00Z'] }),
        ),
        source: Type.Optional(Type.Literal('web')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    tbValidator(
      'header',
      Type.Object({
        prefer: Type.Optional(
          Type.String({ pattern: '^wait(=([1-9]|[1-9][0-9]|60))?$', examples: ['wait=5'] }),
        ),
        'cancel-after': Type.Optional(Type.String({ examples: ['5m'] })),
      }),
    ),
    tbValidator('json', SchemasVersionPredictionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/predictions/:prediction_id',
    tbValidator('param', Type.Object({ prediction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions/:prediction_id/cancel',
    tbValidator('param', Type.Object({ prediction_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
