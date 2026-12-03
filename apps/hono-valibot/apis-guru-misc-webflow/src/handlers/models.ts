import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  EmptySchema,
  PatchDataBundleIdSchema,
  PatchModelIdSchema,
  PatchTrainingIdSchema,
  PostDataBundlesSchema,
  PostModelsSchema,
  PostTrainingsSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostModelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/models', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/models/:modelId', sValidator('param', v.object({ modelId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/models/:modelId', sValidator('param', v.object({ modelId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchModelIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostDataBundlesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', v.object({ dataBundleId: v.string(), modelId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchDataBundleIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ status: v.string(), nextToken: v.string(), maxResults: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostTrainingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    sValidator('param', v.object({ modelId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', v.object({ modelId: v.string(), trainingId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', v.object({ modelId: v.string(), trainingId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchTrainingIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
