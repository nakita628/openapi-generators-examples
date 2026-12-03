import { Elysia, t } from 'elysia'
import { UsageSnapshotEntitySchema } from '../../components/schemas'
import { UsageSnapshotsModel } from './model'

export const usageSnapshots = new Elysia()
  .model({ UsageSnapshotEntity: UsageSnapshotEntitySchema })
  .get('/usage_snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsageSnapshotsModel.GetUsageSnapshotsQuery,
    response: {
      200: UsageSnapshotsModel.GetUsageSnapshotsResponse200,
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
      tags: ['usage_snapshots'],
      summary: 'List Usage Snapshots',
      description: 'List Usage Snapshots',
      operationId: 'GetUsageSnapshots',
    },
  })
