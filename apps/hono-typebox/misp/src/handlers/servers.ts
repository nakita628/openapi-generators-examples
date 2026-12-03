import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .post('/servers/add', tbValidator('json', ServerNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/servers/edit/:serverId',
    tbValidator('param', Type.Object({ serverId: Type.Union([ServerIdSchema, UUIDSchema]) })),
    tbValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    tbValidator('param', Type.Object({ serverId: Type.Union([ServerIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    tbValidator(
      'param',
      Type.Object({
        serverId: Type.Union([ServerIdSchema, UUIDSchema]),
        pullTechnique: Type.Union([
          Type.Literal('full'),
          Type.Literal('incremental'),
          Type.Literal('pull_relevant_clusters'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    tbValidator(
      'param',
      Type.Object({
        serverId: Type.Union([ServerIdSchema, UUIDSchema]),
        pushTechnique: Type.Union([Type.Literal('full'), Type.Literal('incremental')]),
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
    tbValidator(
      'param',
      Type.Object({
        workerType: Type.Union([
          Type.Literal('default'),
          Type.Literal('email'),
          Type.Literal('scheduler'),
          Type.Literal('cache'),
          Type.Literal('prio'),
          Type.Literal('update'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/stopWorker/:workerPid',
    tbValidator('param', Type.Object({ workerPid: Type.String({ pattern: '^\\d+$' }) })),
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
    tbValidator(
      'param',
      Type.Object({ settingName: Type.String({ examples: ['MISP.background_jobs'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    tbValidator(
      'param',
      Type.Object({ settingName: Type.String({ examples: ['MISP.background_jobs'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        value: Type.Optional(
          Type.Union([Type.String(), Type.Boolean(), Type.Number(), Type.Object({})]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/import',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(ServerNameSchema),
        url: Type.Optional(Type.String({ examples: ['https://misppriv.circl.lu'] })),
        uuid: Type.Optional(UUIDSchema),
        authkey: Type.Optional(AuthKeyRawSchema),
        Organisation: Type.Optional(Type.Object({ name: Type.Optional(OrganisationNameSchema) })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
