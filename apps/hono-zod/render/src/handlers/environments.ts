import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EnvironmentPOSTInputSchema,
  EnvironmentResourcesPOSTInputSchema,
  EnvironmentPATCHInputSchema,
} from '../components'

export const environmentsHandler = new Hono()
  .get(
    '/environments',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        projectId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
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
  .post('/environments', sValidator('json', EnvironmentPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/environments/:environmentId',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator('json', EnvironmentPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/environments/:environmentId/resources',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator('json', EnvironmentResourcesPOSTInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/environments/:environmentId/resources',
    sValidator('param', z.object({ environmentId: z.string() })),
    sValidator(
      'query',
      z.object({
        resourceIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .meta({
                description:
                  'The ID of an env group, a service, a Postgres database, or a Redis instance',
              }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
