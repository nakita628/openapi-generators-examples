import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema, PatchDatasetIdSchema, PostDatasetsSchema } from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    sValidator('query', type({ 'nextToken?': 'string', 'maxResults?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostDatasetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/datasets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/datasets/:datasetId', sValidator('param', type({ datasetId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/datasets/:datasetId', sValidator('param', type({ datasetId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/datasets/:datasetId',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/datasets/:datasetId',
    sValidator('param', type({ datasetId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchDatasetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
