import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganisationNameSchema,
  ServerIdSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerSchema,
  AuthKeyRawSchema,
  UUIDSchema,
  ServerResponseResponse,
  ServerListResponseResponse,
  DeleteServerResponseResponse,
  PullServerResponseResponse,
  PushServerResponseResponse,
  ServerVersionResponseResponse,
  ServerPyMISPVersionResponseResponse,
  ServerSettingsResponseResponse,
  StartWorkerResponseResponse,
  StopWorkerResponseResponse,
  KillAllWorkersResponseResponse,
  RestartWorkersResponseResponse,
  RestartDeadWorkersResponseResponse,
  GetWorkersResponseResponse,
  UpdateServerResponseResponse,
  UpdateServerJSONResponseResponse,
  CacheServerResponseResponse,
  CreateSyncResponseResponse,
  GetInstanceUUIDResponseResponse,
  GetServerSettingResponseResponse,
  EditServerSettingResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const serversHandler = new Hono()
  .post(
    '/servers/add',
    describeRoute({
      summary: 'Add server',
      operationId: 'addServer',
      tags: ['Servers'],
      responses: {
        '200': ServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ServerNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/edit/:serverId',
    describeRoute({
      summary: 'Edit server',
      operationId: 'editServer',
      tags: ['Servers'],
      responses: {
        '200': ServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/delete/:serverId',
    describeRoute({
      summary: 'Delete server',
      operationId: 'deleteServer',
      tags: ['Servers'],
      responses: {
        '200': DeleteServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers',
    describeRoute({
      summary: 'Get servers',
      operationId: 'getServers',
      tags: ['Servers'],
      responses: {
        '200': ServerListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    describeRoute({
      summary: 'Pull server',
      operationId: 'pullServer',
      tags: ['Servers'],
      responses: {
        '200': PullServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Push server',
      operationId: 'pushServer',
      tags: ['Servers'],
      responses: {
        '200': PushServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
  .get(
    '/servers/getVersion',
    describeRoute({
      summary: 'Get current instance version',
      operationId: 'getServerVersion',
      tags: ['Servers'],
      responses: {
        '200': ServerVersionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/getPyMISPVersion',
    describeRoute({
      summary: 'Get current instance PyMISP version',
      operationId: 'getPyMISPVersion',
      tags: ['Servers'],
      responses: {
        '200': ServerPyMISPVersionResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/serverSettings',
    describeRoute({
      summary: 'Get current instance settings and diagnostics',
      operationId: 'getServerSettings',
      tags: ['Servers'],
      responses: {
        '200': ServerSettingsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/getWorkers',
    describeRoute({
      summary: 'Get workers',
      operationId: 'getWorkers',
      tags: ['Servers'],
      responses: {
        '200': GetWorkersResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/startWorker/:workerType',
    describeRoute({
      summary: 'Start worker',
      operationId: 'startWorker',
      tags: ['Servers'],
      responses: {
        '200': StartWorkerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Stop worker',
      operationId: 'stopWorker',
      tags: ['Servers'],
      responses: {
        '200': StopWorkerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workerPid: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/killAllWorkers',
    describeRoute({
      summary: 'Kill all workers',
      operationId: 'killAllWorkers',
      tags: ['Servers'],
      responses: {
        '200': KillAllWorkersResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/restartWorkers',
    describeRoute({
      summary: 'Restart workers',
      operationId: 'restartWorkers',
      tags: ['Servers'],
      responses: {
        '200': RestartWorkersResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/restartDeadWorkers',
    describeRoute({
      summary: 'Restart dead workers',
      operationId: 'restartDeadWorkers',
      tags: ['Servers'],
      responses: {
        '200': RestartDeadWorkersResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/update',
    describeRoute({
      summary: 'Update server',
      operationId: 'updateServer',
      tags: ['Servers'],
      responses: {
        '200': UpdateServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/updateJSON',
    describeRoute({
      summary:
        'Update server JSON libraries (galaxies, taxonomies, object templates, object relationships, noticelists, warninglists). For async updates, use the /servers/updateJSON/async:1 endpoint instead.',
      operationId: 'updateServerJSON',
      tags: ['Servers'],
      responses: {
        '200': UpdateServerJSONResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/cache',
    describeRoute({
      summary: 'Cache server',
      operationId: 'cacheServer',
      tags: ['Servers'],
      responses: {
        '200': CacheServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/createSync',
    describeRoute({
      summary: 'Create sync',
      operationId: 'createSync',
      tags: ['Servers'],
      responses: {
        '200': CreateSyncResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/getInstanceUUID',
    describeRoute({
      summary: 'Get instance UUID',
      operationId: 'getServerUuid',
      tags: ['Servers'],
      responses: {
        '200': GetInstanceUUIDResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/getSetting/:settingName',
    describeRoute({
      summary: 'Get server setting by name',
      operationId: 'getServerSetting',
      tags: ['Servers'],
      responses: {
        '200': GetServerSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Edit server setting',
      operationId: 'editServerSetting',
      tags: ['Servers'],
      responses: {
        '200': EditServerSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
        }),
      ),
    ),
    validator(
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
    describeRoute({
      summary: 'Import server',
      operationId: 'importServer',
      tags: ['Servers'],
      responses: {
        '200': ServerResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
