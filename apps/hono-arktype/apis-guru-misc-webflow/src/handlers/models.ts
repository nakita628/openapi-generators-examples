import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostModelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/models', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/models/:modelId', sValidator('param', type({ modelId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/models/:modelId', sValidator('param', type({ modelId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/models/:modelId',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchModelIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    sValidator('param', type({ modelId: 'string' })),
    sValidator(
      'query',
      type({ 'status?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostDataBundlesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', type({ dataBundleId: 'string', modelId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', type({ dataBundleId: 'string', modelId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', type({ dataBundleId: 'string', modelId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchDataBundleIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    sValidator('param', type({ modelId: 'string' })),
    sValidator(
      'query',
      type({ 'status?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostTrainingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    sValidator('param', type({ modelId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', type({ modelId: 'string', trainingId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', type({ modelId: 'string', trainingId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchTrainingIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
