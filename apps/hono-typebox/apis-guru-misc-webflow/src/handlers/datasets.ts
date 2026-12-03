import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema, PatchDatasetIdSchema, PostDatasetsSchema } from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostDatasetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/datasets', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/datasets/:datasetId',
    tbValidator('param', Type.Object({ datasetId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchDatasetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
