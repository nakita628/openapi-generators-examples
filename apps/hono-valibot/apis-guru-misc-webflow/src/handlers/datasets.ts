import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema, PatchDatasetIdSchema, PostDatasetsSchema } from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    sValidator('query', v.partial(v.object({ nextToken: v.string(), maxResults: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostDatasetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/datasets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/datasets/:datasetId', sValidator('param', v.object({ datasetId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/datasets/:datasetId',
    sValidator('param', v.object({ datasetId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchDatasetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
