import { Elysia, t } from 'elysia'
import { RemoteBandwidthSnapshotEntitySchema } from '../../components/schemas'
import { RemoteBandwidthSnapshotsModel } from './model'

export const remoteBandwidthSnapshots = new Elysia()
  .model({ RemoteBandwidthSnapshotEntity: RemoteBandwidthSnapshotEntitySchema })
  .get('/remote_bandwidth_snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: RemoteBandwidthSnapshotsModel.GetRemoteBandwidthSnapshotsQuery,
    response: {
      200: RemoteBandwidthSnapshotsModel.GetRemoteBandwidthSnapshotsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['remote_bandwidth_snapshots'],
      summary: 'List Remote Bandwidth Snapshots',
      description: 'List Remote Bandwidth Snapshots',
      operationId: 'GetRemoteBandwidthSnapshots',
    },
  })
