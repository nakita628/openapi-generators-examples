import { Hono } from 'hono'
import {
  postServersAddHandler,
  putServersEditServerIdHandler,
  postServersDeleteServerIdHandler,
  getServersHandler,
  getServersPullServerIdPullTechniqueHandler,
  getServersPushServerIdPushTechniqueHandler,
  getServersGetVersionHandler,
  getServersGetPyMISPVersionHandler,
  getServersServerSettingsHandler,
  getServersGetWorkersHandler,
  postServersStartWorkerWorkerTypeHandler,
  postServersStopWorkerWorkerPidHandler,
  postServersKillAllWorkersHandler,
  postServersRestartWorkersHandler,
  postServersRestartDeadWorkersHandler,
  postServersUpdateHandler,
  postServersUpdateJSONHandler,
  postServersCacheHandler,
  postServersCreateSyncHandler,
  getServersGetInstanceUUIDHandler,
  getServersGetSettingSettingNameHandler,
  postServersServerSettingsEditSettingNameHandler,
  postServersImportHandler,
} from '../routes'

export const serversHandler = new Hono()
  .post(
    '/servers/add',
    postServersAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/servers/edit/:serverId',
    putServersEditServerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/delete/:serverId',
    postServersDeleteServerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers',
    getServersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/pull/:serverId/:pullTechnique',
    getServersPullServerIdPullTechniqueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/push/:serverId/:pushTechnique',
    getServersPushServerIdPushTechniqueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/getVersion',
    getServersGetVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/getPyMISPVersion',
    getServersGetPyMISPVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/serverSettings',
    getServersServerSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/getWorkers',
    getServersGetWorkersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/startWorker/:workerType',
    postServersStartWorkerWorkerTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/stopWorker/:workerPid',
    postServersStopWorkerWorkerPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/killAllWorkers',
    postServersKillAllWorkersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/restartWorkers',
    postServersRestartWorkersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/restartDeadWorkers',
    postServersRestartDeadWorkersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/update',
    postServersUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/updateJSON',
    postServersUpdateJSONHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/cache',
    postServersCacheHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/createSync',
    postServersCreateSyncHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/getInstanceUUID',
    getServersGetInstanceUUIDHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/servers/getSetting/:settingName',
    getServersGetSettingSettingNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/serverSettingsEdit/:settingName',
    postServersServerSettingsEditSettingNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/servers/import',
    postServersImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
