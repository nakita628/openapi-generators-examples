import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleRunSchema,
  ShuttleRunsSchema,
  UserBaseSchema,
} from '../../components/schemas'
import { ShuttleRunsModel } from './model'

export const shuttleRuns = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleRun: ShuttleRunSchema,
    ShuttleRuns: ShuttleRunsSchema,
    UserBase: UserBaseSchema,
  })
  .get('/shuttle_runs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleRunsModel.getShuttleRunsV20260Query,
    headers: ShuttleRunsModel.getShuttleRunsV20260Headers,
    response: {
      200: 'ShuttleRuns',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle runs',
      description: 'Returns a paginated list of runs for the shuttle job identified by\n`job_id`.',
      operationId: 'get_shuttle_runs_v2026.0',
    },
  })
  .get('/shuttle_runs/:shuttle_run_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleRunsModel.getShuttleRunsIdV20260Params,
    headers: ShuttleRunsModel.getShuttleRunsIdV20260Headers,
    response: {
      200: 'ShuttleRun',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle run by ID',
      description:
        'Returns details for a single shuttle run identified by its ID, including\nits mode, state, timing, and transfer statistics.',
      operationId: 'get_shuttle_runs_id_v2026.0',
    },
  })
