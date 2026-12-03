import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreatePredictionBodySchema, EndPredictionBodySchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    tbValidator(
      'query',
      Type.Object({
        broadcaster_id: Type.String(),
        id: Type.Optional(Type.Array(Type.String())),
        first: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/predictions', tbValidator('json', CreatePredictionBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/predictions', tbValidator('json', EndPredictionBodySchema), (c) => { throw new Error('Not implemented') })
