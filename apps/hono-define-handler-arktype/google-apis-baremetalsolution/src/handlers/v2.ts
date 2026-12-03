import { Hono } from 'hono'
import {
  postV2InstanceDetachLunHandler,
  getV2LocationInstanceProvisioningSettingsFetchHandler,
  getV2LocationNetworksListNetworkUsageHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameLocationsHandler,
  postV2NameDisableInteractiveSerialConsoleHandler,
  postV2NameEnableInteractiveSerialConsoleHandler,
  postV2NameEvictHandler,
  postV2NameRenameHandler,
  postV2NameResetHandler,
  postV2NameStartHandler,
  postV2NameStopHandler,
  getV2ParentInstancesHandler,
  postV2ParentInstancesHandler,
  getV2ParentLunsHandler,
  getV2ParentNetworksHandler,
  getV2ParentNfsSharesHandler,
  postV2ParentNfsSharesHandler,
  postV2ParentProvisioningConfigsHandler,
  postV2ParentProvisioningConfigsSubmitHandler,
  getV2ParentProvisioningQuotasHandler,
  getV2ParentSnapshotsHandler,
  postV2ParentSnapshotsHandler,
  getV2ParentSshKeysHandler,
  postV2ParentSshKeysHandler,
  getV2ParentVolumesHandler,
  postV2VolumeSnapshotRestoreVolumeSnapshotHandler,
  postV2VolumeResizeHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/:instance:detachLun',
    postV2InstanceDetachLunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:location/instanceProvisioningSettings:fetch',
    getV2LocationInstanceProvisioningSettingsFetchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:location/networks:listNetworkUsage',
    getV2LocationNetworksListNetworkUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/locations',
    getV2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:disableInteractiveSerialConsole',
    postV2NameDisableInteractiveSerialConsoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:enableInteractiveSerialConsole',
    postV2NameEnableInteractiveSerialConsoleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:evict',
    postV2NameEvictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:rename',
    postV2NameRenameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:reset',
    postV2NameResetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:start',
    postV2NameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:stop',
    postV2NameStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/instances',
    getV2ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/instances',
    postV2ParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/luns',
    getV2ParentLunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/networks',
    getV2ParentNetworksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/nfsShares',
    getV2ParentNfsSharesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/nfsShares',
    postV2ParentNfsSharesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/provisioningConfigs',
    postV2ParentProvisioningConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/provisioningConfigs:submit',
    postV2ParentProvisioningConfigsSubmitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/provisioningQuotas',
    getV2ParentProvisioningQuotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/snapshots',
    getV2ParentSnapshotsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/snapshots',
    postV2ParentSnapshotsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/sshKeys',
    getV2ParentSshKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/sshKeys',
    postV2ParentSshKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/volumes',
    getV2ParentVolumesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:volumeSnapshot:restoreVolumeSnapshot',
    postV2VolumeSnapshotRestoreVolumeSnapshotHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:volume:resize',
    postV2VolumeResizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
