import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post('/servers/add', sValidator('json', Schema.toStandardSchemaV1(ServerNoIdSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/servers/edit/:serverId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ServerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers', (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
          pullTechnique: Schema.Literals(['full', 'incremental', 'pull_relevant_clusters']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
          pushTechnique: Schema.Literals(['full', 'incremental']),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workerType: Schema.Literals(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/stopWorker/:workerPid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workerPid: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Boolean, Schema.Number, Schema.Struct({})]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/import',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(ServerNameSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
          ),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey: Schema.optionalKey(AuthKeyRawSchema),
          Organisation: Schema.optionalKey(
            Schema.Struct({ name: Schema.optionalKey(OrganisationNameSchema) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
