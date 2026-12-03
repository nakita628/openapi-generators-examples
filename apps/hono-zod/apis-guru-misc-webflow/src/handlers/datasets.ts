import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema, PatchDatasetIdSchema, PostDatasetsSchema } from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    sValidator(
      'query',
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostDatasetsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/datasets', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/datasets/:datasetId', sValidator('param', z.object({ datasetId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/datasets/:datasetId',
    sValidator('param', z.object({ datasetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/datasets/:datasetId',
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/datasets/:datasetId',
    sValidator('param', z.object({ datasetId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchDatasetIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
