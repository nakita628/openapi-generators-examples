import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) })),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    sValidator('param', v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    sValidator(
      'param',
      v.object({
        serverId: v.union([ServerIdSchema, UUIDSchema]),
        pullTechnique: v.picklist(['full', 'incremental', 'pull_relevant_clusters']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    sValidator(
      'param',
      v.object({
        serverId: v.union([ServerIdSchema, UUIDSchema]),
        pushTechnique: v.picklist(['full', 'incremental']),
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
      v.object({
        workerType: v.picklist(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/stopWorker/:workerPid',
    sValidator('param', v.object({ workerPid: v.pipe(v.string(), v.regex(/^\d+$/)) })),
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
      v.object({
        settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    sValidator(
      'param',
      v.object({
        settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(v.object({ value: v.union([v.string(), v.boolean(), v.number(), v.object({})]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/import',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: ServerNameSchema,
          url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
          uuid: UUIDSchema,
          authkey: AuthKeyRawSchema,
          Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
