import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PostPredictionsSchema } from '../components'

export const predictionsHandler = new Hono()
  .get(
    '/predictions',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/predictions',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostPredictionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/predictions', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
