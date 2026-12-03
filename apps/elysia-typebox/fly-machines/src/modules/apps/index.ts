import { Elysia, t } from 'elysia'
import {
  AppSchema,
  CheckStatusSchema,
  CreateAppRequestSchema,
  CreateLeaseRequestSchema,
  CreateMachineRequestSchema,
  CreateVolumeRequestSchema,
  ErrorResponseSchema,
  ExtendVolumeRequestSchema,
  ExtendVolumeResponseSchema,
  ImageRefSchema,
  LeaseSchema,
  ListAppSchema,
  ListAppsResponseSchema,
  ListenSocketSchema,
  MachineSchema,
  MachineEventSchema,
  MachineExecRequestSchema,
  MachineVersionSchema,
  OrganizationSchema,
  ProcessStatSchema,
  SignalRequestSchema,
  StopRequestSchema,
  UpdateMachineRequestSchema,
  UpdateVolumeRequestSchema,
  VolumeSchema,
  VolumeSnapshotSchema,
  ApiDNSConfigSchema,
  ApiFileSchema,
  ApiHTTPOptionsSchema,
  ApiHTTPResponseOptionsSchema,
  ApiMachineCheckSchema,
  ApiMachineConfigSchema,
  ApiMachineGuestSchema,
  ApiMachineHTTPHeaderSchema,
  ApiMachineInitSchema,
  ApiMachineMetricsSchema,
  ApiMachineMountSchema,
  ApiMachinePortSchema,
  ApiMachineProcessSchema,
  ApiMachineRestartSchema,
  ApiMachineServiceSchema,
  ApiMachineServiceConcurrencySchema,
  ApiProxyProtoOptionsSchema,
  ApiStaticSchema,
  ApiStopConfigSchema,
  ApiTLSOptionsSchema,
  MainStatusCodeSchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    App: AppSchema,
    CheckStatus: CheckStatusSchema,
    CreateAppRequest: CreateAppRequestSchema,
    CreateLeaseRequest: CreateLeaseRequestSchema,
    CreateMachineRequest: CreateMachineRequestSchema,
    CreateVolumeRequest: CreateVolumeRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    ExtendVolumeRequest: ExtendVolumeRequestSchema,
    ExtendVolumeResponse: ExtendVolumeResponseSchema,
    ImageRef: ImageRefSchema,
    Lease: LeaseSchema,
    ListApp: ListAppSchema,
    ListAppsResponse: ListAppsResponseSchema,
    ListenSocket: ListenSocketSchema,
    Machine: MachineSchema,
    MachineEvent: MachineEventSchema,
    MachineExecRequest: MachineExecRequestSchema,
    MachineVersion: MachineVersionSchema,
    Organization: OrganizationSchema,
    ProcessStat: ProcessStatSchema,
    SignalRequest: SignalRequestSchema,
    StopRequest: StopRequestSchema,
    UpdateMachineRequest: UpdateMachineRequestSchema,
    UpdateVolumeRequest: UpdateVolumeRequestSchema,
    Volume: VolumeSchema,
    VolumeSnapshot: VolumeSnapshotSchema,
    ApiDNSConfig: ApiDNSConfigSchema,
    ApiFile: ApiFileSchema,
    ApiHTTPOptions: ApiHTTPOptionsSchema,
    ApiHTTPResponseOptions: ApiHTTPResponseOptionsSchema,
    ApiMachineCheck: ApiMachineCheckSchema,
    ApiMachineConfig: ApiMachineConfigSchema,
    ApiMachineGuest: ApiMachineGuestSchema,
    ApiMachineHTTPHeader: ApiMachineHTTPHeaderSchema,
    ApiMachineInit: ApiMachineInitSchema,
    ApiMachineMetrics: ApiMachineMetricsSchema,
    ApiMachineMount: ApiMachineMountSchema,
    ApiMachinePort: ApiMachinePortSchema,
    ApiMachineProcess: ApiMachineProcessSchema,
    ApiMachineRestart: ApiMachineRestartSchema,
    ApiMachineService: ApiMachineServiceSchema,
    ApiMachineServiceConcurrency: ApiMachineServiceConcurrencySchema,
    ApiProxyProtoOptions: ApiProxyProtoOptionsSchema,
    ApiStatic: ApiStaticSchema,
    ApiStopConfig: ApiStopConfigSchema,
    ApiTLSOptions: ApiTLSOptionsSchema,
    MainStatusCode: MainStatusCodeSchema,
  })
  .get('/apps', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.Apps_listQuery,
    response: { 200: 'ListAppsResponse' },
    detail: { tags: ['Apps'], operationId: 'Apps_list' },
  })
  .post('/apps', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAppRequest',
    response: { 201: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Apps'], operationId: 'Apps_create' },
  })
  .get('/apps/:app_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Apps_showParams,
    response: { 200: 'App' },
    detail: { tags: ['Apps'], operationId: 'Apps_show' },
  })
  .delete('/apps/:app_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Apps_deleteParams,
    response: { 202: t.Void() },
    detail: { tags: ['Apps'], operationId: 'Apps_delete' },
  })
  .get('/apps/:app_name/machines', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_listParams,
    query: AppsModel.Machines_listQuery,
    response: { 200: AppsModel.Machines_listResponse200 },
    detail: { tags: ['Machines'], operationId: 'Machines_list' },
  })
  .post('/apps/:app_name/machines', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_createParams,
    body: 'CreateMachineRequest',
    response: { 200: 'Machine' },
    detail: { tags: ['Machines'], operationId: 'Machines_create' },
  })
  .get('/apps/:app_name/machines/:machine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_showParams,
    response: { 200: 'Machine' },
    detail: { tags: ['Machines'], operationId: 'Machines_show' },
  })
  .post('/apps/:app_name/machines/:machine_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_updateParams,
    body: 'UpdateMachineRequest',
    response: { 200: 'Machine', 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_update' },
  })
  .delete('/apps/:app_name/machines/:machine_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_deleteParams,
    response: { 200: t.Void() },
    detail: { tags: ['Machines'], operationId: 'Machines_delete' },
  })
  .post('/apps/:app_name/machines/:machine_id/cordon', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_cordonParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Machines'],
      description:
        '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
      operationId: 'Machines_cordon',
    },
  })
  .get('/apps/:app_name/machines/:machine_id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_list_eventsParams,
    response: { 200: AppsModel.Machines_list_eventsResponse200 },
    detail: { tags: ['Machines'], operationId: 'Machines_list_events' },
  })
  .post('/apps/:app_name/machines/:machine_id/exec', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_execParams,
    body: 'MachineExecRequest',
    response: { 200: AppsModel.Machines_execResponse200, 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_exec' },
  })
  .get('/apps/:app_name/machines/:machine_id/lease', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_show_leaseParams,
    response: { 200: 'Lease' },
    detail: { tags: ['Machines'], operationId: 'Machines_show_lease' },
  })
  .post('/apps/:app_name/machines/:machine_id/lease', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_create_leaseParams,
    body: 'CreateLeaseRequest',
    response: { 200: 'Lease' },
    detail: { tags: ['Machines'], operationId: 'Machines_create_lease' },
  })
  .delete('/apps/:app_name/machines/:machine_id/lease', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_release_leaseParams,
    response: { 200: t.Void() },
    detail: { tags: ['Machines'], operationId: 'Machines_release_lease' },
  })
  .get('/apps/:app_name/machines/:machine_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_show_metadataParams,
    response: { 200: AppsModel.Machines_show_metadataResponse200 },
    detail: { tags: ['Machines'], operationId: 'Machines_show_metadata' },
  })
  .post('/apps/:app_name/machines/:machine_id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_update_metadataParams,
    response: { 204: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_update_metadata' },
  })
  .delete('/apps/:app_name/machines/:machine_id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_delete_metadataParams,
    response: { 204: t.Void() },
    detail: { tags: ['Machines'], operationId: 'Machines_delete_metadata' },
  })
  .get('/apps/:app_name/machines/:machine_id/ps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_list_processesParams,
    query: AppsModel.Machines_list_processesQuery,
    response: { 200: AppsModel.Machines_list_processesResponse200, 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_list_processes' },
  })
  .post('/apps/:app_name/machines/:machine_id/restart', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_restartParams,
    query: AppsModel.Machines_restartQuery,
    response: { 200: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_restart' },
  })
  .post('/apps/:app_name/machines/:machine_id/signal', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_signalParams,
    body: 'SignalRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_signal' },
  })
  .post('/apps/:app_name/machines/:machine_id/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_startParams,
    response: { 200: t.Void() },
    detail: { tags: ['Machines'], operationId: 'Machines_start' },
  })
  .post('/apps/:app_name/machines/:machine_id/stop', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_stopParams,
    body: 'StopRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_stop' },
  })
  .post('/apps/:app_name/machines/:machine_id/uncordon', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_uncordonParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Machines'],
      description:
        '“Cordoning” a machine refers to disabling its services, so the proxy won’t route requests to it. In flyctl this is used by blue/green deployments; one set of machines is started up with services disabled, and when they are all healthy, the services are enabled on the new machines and disabled on the old ones.',
      operationId: 'Machines_uncordon',
    },
  })
  .get('/apps/:app_name/machines/:machine_id/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_list_versionsParams,
    response: { 200: AppsModel.Machines_list_versionsResponse200 },
    detail: { tags: ['Machines'], operationId: 'Machines_list_versions' },
  })
  .get('/apps/:app_name/machines/:machine_id/wait', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Machines_waitParams,
    query: AppsModel.Machines_waitQuery,
    response: { 200: t.Void(), 400: 'ErrorResponse' },
    detail: { tags: ['Machines'], operationId: 'Machines_wait' },
  })
  .get('/apps/:app_name/volumes', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_listParams,
    response: { 200: AppsModel.Volumes_listResponse200 },
    detail: { tags: ['Volumes'], operationId: 'Volumes_list' },
  })
  .post('/apps/:app_name/volumes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_createParams,
    body: 'CreateVolumeRequest',
    response: { 200: 'Volume' },
    detail: { tags: ['Volumes'], operationId: 'Volumes_create' },
  })
  .get('/apps/:app_name/volumes/:volume_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_get_by_idParams,
    response: { 200: 'Volume' },
    detail: { tags: ['Volumes'], operationId: 'Volumes_get_by_id' },
  })
  .post('/apps/:app_name/volumes/:volume_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_updateParams,
    body: 'UpdateVolumeRequest',
    response: { 200: 'Volume', 400: 'ErrorResponse' },
    detail: { tags: ['Volumes'], operationId: 'Volumes_update' },
  })
  .delete('/apps/:app_name/volumes/:volume_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volume_deleteParams,
    response: { 200: 'Volume' },
    detail: { tags: ['Volumes'], operationId: 'Volume_delete' },
  })
  .put('/apps/:app_name/volumes/:volume_id/extend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_extendParams,
    body: 'ExtendVolumeRequest',
    response: { 200: 'ExtendVolumeResponse' },
    detail: { tags: ['Volumes'], operationId: 'Volumes_extend' },
  })
  .get('/apps/:app_name/volumes/:volume_id/snapshots', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.Volumes_list_snapshotsParams,
    response: { 200: AppsModel.Volumes_list_snapshotsResponse200 },
    detail: { tags: ['Volumes'], operationId: 'Volumes_list_snapshots' },
  })
  .post('/apps/:app_name/volumes/:volume_id/snapshots', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.createVolumeSnapshotParams,
    response: { 200: t.Void() },
    detail: { tags: ['Volumes'], operationId: 'createVolumeSnapshot' },
  })
