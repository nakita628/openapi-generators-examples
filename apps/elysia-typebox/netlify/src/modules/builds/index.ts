import { Elysia, t } from 'elysia'
import { BuildSchema, BuildStatusSchema, ErrorSchema } from '../../components/schemas'
import { BuildsModel } from './model'

export const builds = new Elysia()
  .model({ Build: BuildSchema, BuildStatus: BuildStatusSchema, Error: ErrorSchema })
  .get('/builds/:build_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildsModel.getSiteBuildParams,
    response: { 200: 'Build', default: 'Error' },
    detail: { tags: ['build'], summary: 'Get a build', operationId: 'getSiteBuild' },
  })
  .post('/builds/:build_id/log', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildsModel.updateSiteBuildLogParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['buildLogMsg'],
      summary: 'Add a message to a build log',
      operationId: 'updateSiteBuildLog',
    },
  })
  .post('/builds/:build_id/start', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BuildsModel.notifyBuildStartParams,
    query: BuildsModel.notifyBuildStartQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['build'],
      summary: 'Mark a build as started',
      operationId: 'notifyBuildStart',
    },
  })
  .get('/:account_slug/builds/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: BuildsModel.getAccountBuildStatusParams,
    response: { 200: BuildsModel.getAccountBuildStatusResponse200, default: 'Error' },
    detail: {
      tags: ['build'],
      summary: "Get a team's build status",
      description:
        "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
      operationId: 'getAccountBuildStatus',
    },
  })
