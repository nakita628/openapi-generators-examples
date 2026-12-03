import { Hono } from 'hono'
import {
  getAppsHandler,
  postAppsHandler,
  getAppsAppNameHandler,
  deleteAppsAppNameHandler,
  getAppsAppNameMachinesHandler,
  postAppsAppNameMachinesHandler,
  getAppsAppNameMachinesMachineIdHandler,
  postAppsAppNameMachinesMachineIdHandler,
  deleteAppsAppNameMachinesMachineIdHandler,
  postAppsAppNameMachinesMachineIdCordonHandler,
  getAppsAppNameMachinesMachineIdEventsHandler,
  postAppsAppNameMachinesMachineIdExecHandler,
  getAppsAppNameMachinesMachineIdLeaseHandler,
  postAppsAppNameMachinesMachineIdLeaseHandler,
  deleteAppsAppNameMachinesMachineIdLeaseHandler,
  getAppsAppNameMachinesMachineIdMetadataHandler,
  postAppsAppNameMachinesMachineIdMetadataKeyHandler,
  deleteAppsAppNameMachinesMachineIdMetadataKeyHandler,
  getAppsAppNameMachinesMachineIdPsHandler,
  postAppsAppNameMachinesMachineIdRestartHandler,
  postAppsAppNameMachinesMachineIdSignalHandler,
  postAppsAppNameMachinesMachineIdStartHandler,
  postAppsAppNameMachinesMachineIdStopHandler,
  postAppsAppNameMachinesMachineIdUncordonHandler,
  getAppsAppNameMachinesMachineIdVersionsHandler,
  getAppsAppNameMachinesMachineIdWaitHandler,
  getAppsAppNameVolumesHandler,
  postAppsAppNameVolumesHandler,
  getAppsAppNameVolumesVolumeIdHandler,
  postAppsAppNameVolumesVolumeIdHandler,
  deleteAppsAppNameVolumesVolumeIdHandler,
  putAppsAppNameVolumesVolumeIdExtendHandler,
  getAppsAppNameVolumesVolumeIdSnapshotsHandler,
  postAppsAppNameVolumesVolumeIdSnapshotsHandler,
} from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps',
    postAppsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name',
    getAppsAppNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_name',
    deleteAppsAppNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines',
    getAppsAppNameMachinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines',
    postAppsAppNameMachinesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id',
    getAppsAppNameMachinesMachineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id',
    postAppsAppNameMachinesMachineIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_name/machines/:machine_id',
    deleteAppsAppNameMachinesMachineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/cordon',
    postAppsAppNameMachinesMachineIdCordonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/events',
    getAppsAppNameMachinesMachineIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/exec',
    postAppsAppNameMachinesMachineIdExecHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/lease',
    getAppsAppNameMachinesMachineIdLeaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/lease',
    postAppsAppNameMachinesMachineIdLeaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/lease',
    deleteAppsAppNameMachinesMachineIdLeaseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/metadata',
    getAppsAppNameMachinesMachineIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    postAppsAppNameMachinesMachineIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_name/machines/:machine_id/metadata/:key',
    deleteAppsAppNameMachinesMachineIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/ps',
    getAppsAppNameMachinesMachineIdPsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/restart',
    postAppsAppNameMachinesMachineIdRestartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/signal',
    postAppsAppNameMachinesMachineIdSignalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/start',
    postAppsAppNameMachinesMachineIdStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/stop',
    postAppsAppNameMachinesMachineIdStopHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/machines/:machine_id/uncordon',
    postAppsAppNameMachinesMachineIdUncordonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/versions',
    getAppsAppNameMachinesMachineIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/machines/:machine_id/wait',
    getAppsAppNameMachinesMachineIdWaitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/volumes',
    getAppsAppNameVolumesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/volumes',
    postAppsAppNameVolumesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/volumes/:volume_id',
    getAppsAppNameVolumesVolumeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/volumes/:volume_id',
    postAppsAppNameVolumesVolumeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:app_name/volumes/:volume_id',
    deleteAppsAppNameVolumesVolumeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apps/:app_name/volumes/:volume_id/extend',
    putAppsAppNameVolumesVolumeIdExtendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    getAppsAppNameVolumesVolumeIdSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:app_name/volumes/:volume_id/snapshots',
    postAppsAppNameVolumesVolumeIdSnapshotsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
