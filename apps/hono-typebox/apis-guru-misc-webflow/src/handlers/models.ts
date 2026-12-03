import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        owner: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostModelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/models', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/models/:modelId', tbValidator('param', Type.Object({ modelId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchModelIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostDataBundlesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    tbValidator('param', Type.Object({ dataBundleId: Type.String(), modelId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    tbValidator('param', Type.Object({ dataBundleId: Type.String(), modelId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    tbValidator('param', Type.Object({ dataBundleId: Type.String(), modelId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchDataBundleIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PostTrainingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    tbValidator('param', Type.Object({ modelId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    tbValidator('param', Type.Object({ modelId: Type.String(), trainingId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    tbValidator('param', Type.Object({ modelId: Type.String(), trainingId: Type.String() })),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    tbValidator('json', PatchTrainingIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
