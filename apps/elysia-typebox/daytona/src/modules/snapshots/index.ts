import { Elysia, t } from 'elysia'
import {
  BuildInfoSchema,
  CreateBuildInfoSchema,
  CreateSnapshotSchema,
  GpuTypeSchema,
  PaginatedSnapshotsSchema,
  SandboxClassSchema,
  SnapshotDtoSchema,
  SnapshotStateSchema,
  UrlSchema,
} from '../../components/schemas'
import { SnapshotsModel } from './model'

export const snapshots = new Elysia()
  .model({
    BuildInfo: BuildInfoSchema,
    CreateBuildInfo: CreateBuildInfoSchema,
    CreateSnapshot: CreateSnapshotSchema,
    GpuType: GpuTypeSchema,
    PaginatedSnapshots: PaginatedSnapshotsSchema,
    SandboxClass: SandboxClassSchema,
    SnapshotDto: SnapshotDtoSchema,
    SnapshotState: SnapshotStateSchema,
    Url: UrlSchema,
  })
  .get('/snapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SnapshotsModel.getAllSnapshotsQuery,
    headers: SnapshotsModel.getAllSnapshotsHeaders,
    response: { 200: 'PaginatedSnapshots' },
    detail: {
      tags: ['snapshots'],
      summary: 'List all snapshots',
      operationId: 'getAllSnapshots',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/snapshots', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SnapshotsModel.createSnapshotHeaders,
    body: 'CreateSnapshot',
    response: { 200: 'SnapshotDto', 400: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Create a new snapshot',
      operationId: 'createSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/snapshots/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.getSnapshotParams,
    headers: SnapshotsModel.getSnapshotHeaders,
    response: { 200: 'SnapshotDto', 404: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Get snapshot by ID or name',
      operationId: 'getSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/snapshots/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.removeSnapshotParams,
    headers: SnapshotsModel.removeSnapshotHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Delete snapshot',
      operationId: 'removeSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/snapshots/:id/build-logs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.getSnapshotBuildLogsParams,
    query: SnapshotsModel.getSnapshotBuildLogsQuery,
    headers: SnapshotsModel.getSnapshotBuildLogsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Get snapshot build logs',
      description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
      operationId: 'getSnapshotBuildLogs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/snapshots/:id/build-logs-url', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.getSnapshotBuildLogsUrlParams,
    headers: SnapshotsModel.getSnapshotBuildLogsUrlHeaders,
    response: { 200: 'Url' },
    detail: {
      tags: ['snapshots'],
      summary: 'Get snapshot build logs URL',
      operationId: 'getSnapshotBuildLogsUrl',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/snapshots/:id/activate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.activateSnapshotParams,
    headers: SnapshotsModel.activateSnapshotHeaders,
    response: { 200: 'SnapshotDto', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Activate a snapshot',
      operationId: 'activateSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/snapshots/:id/deactivate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SnapshotsModel.deactivateSnapshotParams,
    headers: SnapshotsModel.deactivateSnapshotHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['snapshots'],
      summary: 'Deactivate a snapshot',
      operationId: 'deactivateSnapshot',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
