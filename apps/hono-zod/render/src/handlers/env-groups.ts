import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AddUpdateEnvVarInputSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
} from '../components'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        environmentId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/env-groups', sValidator('json', EnvGroupPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/env-groups/:envGroupId',
    sValidator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId',
    sValidator('param', z.object({ envGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/env-groups/:envGroupId',
    sValidator('param', z.object({ envGroupId: z.string() })),
    sValidator('json', EnvGroupPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    sValidator('param', z.object({ envGroupId: z.string(), serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    sValidator('param', z.object({ envGroupId: z.string(), serviceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    sValidator('json', AddUpdateEnvVarInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    sValidator('json', z.object({ content: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    sValidator('param', z.object({ envGroupId: z.string(), envVarKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
