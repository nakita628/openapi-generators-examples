import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostModelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/models', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/models/:modelId', sValidator('param', z.object({ modelId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/models/:modelId', sValidator('param', z.object({ modelId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchModelIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostDataBundlesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', z.object({ dataBundleId: z.string(), modelId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', z.object({ dataBundleId: z.string(), modelId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator('param', z.object({ dataBundleId: z.string(), modelId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchDataBundleIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostTrainingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    sValidator('param', z.object({ modelId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', z.object({ modelId: z.string(), trainingId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    sValidator('param', z.object({ modelId: z.string(), trainingId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchTrainingIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
