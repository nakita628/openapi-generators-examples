import { Elysia } from 'elysia'
import { ErrorSchema, SnapshotInfoSchema } from '../../components/schemas'
import { SnapshotsModel } from './model'

export const snapshots = new Elysia()
  .model({ Error: ErrorSchema, SnapshotInfo: SnapshotInfoSchema })
  .get('/snapshots', ({ query }) => { throw new Error('Not implemented') }, {
    query: SnapshotsModel.getSnapshotsQuery,
    response: {
      200: SnapshotsModel.getSnapshotsResponse200,
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['snapshots'],
      summary: 'List snapshots',
      description: 'List all snapshots for the team',
      operationId: 'getSnapshots',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
