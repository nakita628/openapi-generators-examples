import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ serverId: type(ServerIdSchema).or(UUIDSchema) })),
    sValidator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    sValidator('param', type({ serverId: type(ServerIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    sValidator(
      'param',
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pullTechnique: "'full' | 'incremental' | 'pull_relevant_clusters'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    sValidator(
      'param',
      type({
        serverId: type(ServerIdSchema).or(UUIDSchema),
        pushTechnique: "'full' | 'incremental'",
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
      type({ workerType: "'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/stopWorker/:workerPid',
    sValidator('param', type({ workerPid: type('string').and(/^\d+$/) })),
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
    sValidator('param', type({ settingName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    sValidator('param', type({ settingName: 'string' })),
    sValidator(
      'json',
      type({ 'value?': type(type(type('string').or('boolean')).or('number')).or(type({})) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/import',
    sValidator(
      'json',
      type({
        'name?': ServerNameSchema,
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
