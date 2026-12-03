import { Elysia } from 'elysia'
import {
  BuildSchema,
  BuildsSchema,
  LifecycleSchema,
  PreviousBuildSchema,
  StatusSchema,
} from '../../components/schemas'
import { RecentBuildsModel } from './model'

export const recentBuilds = new Elysia()
  .model({
    Build: BuildSchema,
    Builds: BuildsSchema,
    Lifecycle: LifecycleSchema,
    PreviousBuild: PreviousBuildSchema,
    Status: StatusSchema,
  })
  .get('/recent-builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecentBuildsModel.getRecentBuildsQuery,
    response: { 200: 'Builds' },
    detail: {
      tags: [],
      description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
      operationId: 'getRecentBuilds',
    },
  })
