import { Elysia, t } from 'elysia'
import { UsageDailySnapshotEntitySchema } from '../../components/schemas'
import { UsageDailySnapshotsModel } from './model'

export const usageDailySnapshots = new Elysia()
  .model({ UsageDailySnapshotEntity: UsageDailySnapshotEntitySchema })
  .get('/usage_daily_snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsageDailySnapshotsModel.GetUsageDailySnapshotsQuery,
    response: {
      200: UsageDailySnapshotsModel.GetUsageDailySnapshotsResponse200,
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
      tags: ['usage_daily_snapshots'],
      summary: 'List Usage Daily Snapshots',
      description: 'List Usage Daily Snapshots',
      operationId: 'GetUsageDailySnapshots',
    },
  })
