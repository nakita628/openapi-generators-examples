import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OrganisationNameSchema,
  ServerIdSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerSchema,
  AuthKeyRawSchema,
  UUIDSchema,
} from '../components'

export const serversHandler = new Hono()
  .post('/servers/add', sValidator('json', ServerNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/servers/edit/:serverId',
    sValidator('param', z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) })),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    sValidator('param', z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    sValidator(
      'param',
      z.object({
        serverId: z.union([ServerIdSchema, UUIDSchema]),
        pullTechnique: z.enum(['full', 'incremental', 'pull_relevant_clusters']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    sValidator(
      'param',
      z.object({
        serverId: z.union([ServerIdSchema, UUIDSchema]),
        pushTechnique: z.enum(['full', 'incremental']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/getVersion', (c) => { throw new Error('Not implemented') })
  .get('/servers/getPyMISPVersion', (c) => { throw new Error('Not implemented') })
  .get('/servers/serverSettings', (c) => { throw new Error('Not implemented') })
  .get('/servers/getWorkers', (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/startWorker/:workerType',
    sValidator(
      'param',
      z.object({
        workerType: z.enum(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/stopWorker/:workerPid',
    sValidator('param', z.object({ workerPid: z.string().regex(/^\d+$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/servers/killAllWorkers', (c) => { throw new Error('Not implemented') })
  .post('/servers/restartWorkers', (c) => { throw new Error('Not implemented') })
  .post('/servers/restartDeadWorkers', (c) => { throw new Error('Not implemented') })
  .post('/servers/update', (c) => { throw new Error('Not implemented') })
  .post('/servers/updateJSON', (c) => { throw new Error('Not implemented') })
  .post('/servers/cache', (c) => { throw new Error('Not implemented') })
  .post('/servers/createSync', (c) => { throw new Error('Not implemented') })
  .get('/servers/getInstanceUUID', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/getSetting/:settingName',
    sValidator(
      'param',
      z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    sValidator(
      'param',
      z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        value: z.union([z.string(), z.boolean(), z.number(), z.object({})]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/import',
    sValidator(
      'json',
      z.object({
        name: ServerNameSchema.exactOptional(),
        url: z
          .string()
          .meta({ examples: ['https://misppriv.circl.lu'] })
          .exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey: AuthKeyRawSchema.exactOptional(),
        Organisation: z.object({ name: OrganisationNameSchema.exactOptional() }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
