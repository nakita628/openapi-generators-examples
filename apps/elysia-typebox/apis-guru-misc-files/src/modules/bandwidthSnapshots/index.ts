import { Elysia, t } from 'elysia'
import { BandwidthSnapshotEntitySchema } from '../../components/schemas'
import { BandwidthSnapshotsModel } from './model'

export const bandwidthSnapshots = new Elysia()
  .model({ BandwidthSnapshotEntity: BandwidthSnapshotEntitySchema })
  .get('/bandwidth_snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: BandwidthSnapshotsModel.GetBandwidthSnapshotsQuery,
    response: {
      200: BandwidthSnapshotsModel.GetBandwidthSnapshotsResponse200,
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
      tags: ['bandwidth_snapshots'],
      summary: 'List Bandwidth Snapshots',
      description: 'List Bandwidth Snapshots',
      operationId: 'GetBandwidthSnapshots',
    },
  })
