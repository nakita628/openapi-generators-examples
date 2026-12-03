import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RegionSchema, PostgresPOSTInputSchema, PostgresPATCHInputSchema } from '../components'

export const postgresHandler = new Hono()
  .get(
    '/postgres',
    sValidator(
      'query',
      z.object({
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        region: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(RegionSchema),
          )
          .exactOptional(),
        suspended: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['suspended', 'not_suspended'])),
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
        includeReplicas: z.stringbool().default(true).exactOptional(),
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
  .post('/postgres', sValidator('json', PostgresPOSTInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/postgres/:postgresId',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/postgres/:postgresId',
    sValidator('param', z.object({ postgresId: z.string() })),
    sValidator('json', PostgresPATCHInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/connection-info',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/recovery',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/recovery',
    sValidator('param', z.object({ postgresId: z.string() })),
    sValidator(
      'json',
      z.object({
        restoreName: z.string().meta({ description: 'Name of the new database.' }).exactOptional(),
        restoreTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The point in time to restore the database to. See `/recovery-info` for restore availability',
          })
          .exactOptional(),
        datadogApiKey: z
          .string()
          .meta({
            description:
              'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
          })
          .exactOptional(),
        datadogSite: z
          .string()
          .meta({
            description:
              'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
          })
          .exactOptional(),
        plan: z
          .string()
          .meta({
            description:
              'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({
            description:
              'The environment to create the new database in. Defaults to the environment of the original database.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/suspend',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/resume',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/restart',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/failover',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/export',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/export',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/credentials',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/postgres/:postgresId/credentials',
    sValidator('param', z.object({ postgresId: z.string() })),
    sValidator(
      'json',
      z.object({ username: z.string().meta({ description: 'Name of the new user.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/postgres/:postgresId/credentials/:username',
    sValidator('param', z.object({ postgresId: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/processes',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/top-queries',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/sizes',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/postgres/:postgresId/query/table-scans',
    sValidator('param', z.object({ postgresId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
