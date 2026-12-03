import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  AuthKeyRawSchema,
  MispSettingSchema,
  NotFoundApiErrorSchema,
  OrganisationSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationNoIdSchema,
  OrganisationTypeSchema,
  PhpServerSettingSchema,
  RoleIdSchema,
  ServerSchema,
  ServerIdSchema,
  ServerListSchema,
  ServerListItemSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerPackageVersionSchema,
  TimestampSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
  UpdateServerResultItemSchema,
  UserSchema,
  UserIdSchema,
  UserNoIdSchema,
  WorkerSchema,
  WorkersStatusSchema,
} from '../../components/schemas'
import { ServersModel } from './model'

export const servers = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    AuthKeyRaw: AuthKeyRawSchema,
    MispSetting: MispSettingSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    Organisation: OrganisationSchema,
    OrganisationId: OrganisationIdSchema,
    OrganisationName: OrganisationNameSchema,
    OrganisationNoId: OrganisationNoIdSchema,
    OrganisationType: OrganisationTypeSchema,
    PhpServerSetting: PhpServerSettingSchema,
    RoleId: RoleIdSchema,
    Server: ServerSchema,
    ServerId: ServerIdSchema,
    ServerList: ServerListSchema,
    ServerListItem: ServerListItemSchema,
    ServerName: ServerNameSchema,
    ServerNoId: ServerNoIdSchema,
    ServerPackageVersion: ServerPackageVersionSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UpdateServerResultItem: UpdateServerResultItemSchema,
    User: UserSchema,
    UserId: UserIdSchema,
    UserNoId: UserNoIdSchema,
    Worker: WorkerSchema,
    WorkersStatus: WorkersStatusSchema,
  })
  .post('/servers/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServerNoId',
    response: {
      200: ServersModel.addServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Add server', operationId: 'addServer' },
  })
  .put('/servers/edit/:serverId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.editServerParams,
    body: 'Server',
    response: {
      200: ServersModel.editServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Edit server', operationId: 'editServer' },
  })
  .post('/servers/delete/:serverId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.deleteServerParams,
    response: {
      200: ServersModel.deleteServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Delete server', operationId: 'deleteServer' },
  })
  .get('/servers', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ServerList',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Get servers', operationId: 'getServers' },
  })
  .get('/servers/pull/:serverId/:pullTechnique', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.pullServerParams,
    response: {
      200: ServersModel.pullServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Pull server', operationId: 'pullServer' },
  })
  .get('/servers/push/:serverId/:pushTechnique', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.pushServerParams,
    response: {
      200: ServersModel.pushServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Push server', operationId: 'pushServer' },
  })
  .get('/servers/getVersion', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.getServerVersionResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary: 'Get current instance version',
      operationId: 'getServerVersion',
    },
  })
  .get('/servers/getPyMISPVersion', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.getPyMISPVersionResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary: 'Get current instance PyMISP version',
      operationId: 'getPyMISPVersion',
    },
  })
  .get('/servers/serverSettings', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.getServerSettingsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary: 'Get current instance settings and diagnostics',
      operationId: 'getServerSettings',
    },
  })
  .get('/servers/getWorkers', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.getWorkersResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Get workers', operationId: 'getWorkers' },
  })
  .post('/servers/startWorker/:workerType', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.startWorkerParams,
    response: {
      200: ServersModel.startWorkerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Start worker', operationId: 'startWorker' },
  })
  .post('/servers/stopWorker/:workerPid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.stopWorkerParams,
    response: {
      200: ServersModel.stopWorkerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Stop worker', operationId: 'stopWorker' },
  })
  .post('/servers/killAllWorkers', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.killAllWorkersResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Kill all workers', operationId: 'killAllWorkers' },
  })
  .post('/servers/restartWorkers', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.restartWorkersResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Restart workers', operationId: 'restartWorkers' },
  })
  .post('/servers/restartDeadWorkers', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.restartDeadWorkersResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary: 'Restart dead workers',
      operationId: 'restartDeadWorkers',
    },
  })
  .post('/servers/update', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.updateServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Update server', operationId: 'updateServer' },
  })
  .post('/servers/updateJSON', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.updateServerJSONResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary:
        'Update server JSON libraries (galaxies, taxonomies, object templates, object relationships, noticelists, warninglists). For async updates, use the /servers/updateJSON/async:1 endpoint instead.',
      operationId: 'updateServerJSON',
    },
  })
  .post('/servers/cache', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.cacheServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Cache server', operationId: 'cacheServer' },
  })
  .post('/servers/createSync', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.createSyncResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Create sync', operationId: 'createSync' },
  })
  .get('/servers/getInstanceUUID', () => { throw new Error('Not implemented') }, {
    response: {
      200: ServersModel.getServerUuidResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Get instance UUID', operationId: 'getServerUuid' },
  })
  .get('/servers/getSetting/:settingName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.getServerSettingParams,
    response: {
      200: 'MispSetting',
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Servers'],
      summary: 'Get server setting by name',
      operationId: 'getServerSetting',
    },
  })
  .post('/servers/serverSettingsEdit/:settingName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.editServerSettingParams,
    body: ServersModel.editServerSettingBody,
    response: {
      200: ServersModel.editServerSettingResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Edit server setting', operationId: 'editServerSetting' },
  })
  .post('/servers/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ServersModel.importServerBody,
    response: {
      200: ServersModel.importServerResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Servers'], summary: 'Import server', operationId: 'importServer' },
  })
