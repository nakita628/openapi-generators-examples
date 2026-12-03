import { Elysia, t } from 'elysia'
import {
  CreateRunnerSchema,
  CreateRunnerResponseSchema,
  RegionTypeSchema,
  RunnerSchema,
  RunnerClassSchema,
  RunnerFullSchema,
  RunnerHealthMetricsSchema,
  RunnerHealthcheckSchema,
  RunnerServiceHealthSchema,
  RunnerSnapshotDtoSchema,
  RunnerStateSchema,
  SandboxClassSchema,
} from '../../components/schemas'
import { RunnersModel } from './model'

export const runners = new Elysia()
  .model({
    CreateRunner: CreateRunnerSchema,
    CreateRunnerResponse: CreateRunnerResponseSchema,
    RegionType: RegionTypeSchema,
    Runner: RunnerSchema,
    RunnerClass: RunnerClassSchema,
    RunnerFull: RunnerFullSchema,
    RunnerHealthMetrics: RunnerHealthMetricsSchema,
    RunnerHealthcheck: RunnerHealthcheckSchema,
    RunnerServiceHealth: RunnerServiceHealthSchema,
    RunnerSnapshotDto: RunnerSnapshotDtoSchema,
    RunnerState: RunnerStateSchema,
    SandboxClass: SandboxClassSchema,
  })
  .get('/runners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RunnersModel.listRunnersQuery,
    headers: RunnersModel.listRunnersHeaders,
    response: { 200: RunnersModel.listRunnersResponse200 },
    detail: {
      tags: ['runners'],
      summary: 'List all runners',
      operationId: 'listRunners',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/runners', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RunnersModel.createRunnerHeaders,
    body: 'CreateRunner',
    response: { 201: 'CreateRunnerResponse' },
    detail: {
      tags: ['runners'],
      summary: 'Create runner',
      operationId: 'createRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/runners/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RunnerFull' },
    detail: {
      tags: ['runners'],
      summary: 'Get info for authenticated runner',
      operationId: 'getInfoForAuthenticatedRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/runners/by-sandbox/:sandboxId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.getRunnerBySandboxIdParams,
    response: { 200: 'RunnerFull' },
    detail: {
      tags: ['runners'],
      summary: 'Get runner by sandbox ID',
      operationId: 'getRunnerBySandboxId',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/runners/by-snapshot-ref', ({ query }) => { throw new Error('Not implemented') }, {
    query: RunnersModel.getRunnersBySnapshotRefQuery,
    response: { 200: RunnersModel.getRunnersBySnapshotRefResponse200 },
    detail: {
      tags: ['runners'],
      summary: 'Get runners by snapshot ref',
      operationId: 'getRunnersBySnapshotRef',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/runners/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.getRunnerByIdParams,
    headers: RunnersModel.getRunnerByIdHeaders,
    response: { 200: 'Runner' },
    detail: {
      tags: ['runners'],
      summary: 'Get runner by ID',
      operationId: 'getRunnerById',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/runners/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.deleteRunnerParams,
    headers: RunnersModel.deleteRunnerHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['runners'],
      summary: 'Delete runner',
      operationId: 'deleteRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/runners/:id/full', ({ params }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.getRunnerFullByIdParams,
    response: { 200: 'RunnerFull' },
    detail: {
      tags: ['runners'],
      summary: 'Get runner by ID',
      operationId: 'getRunnerFullById',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/runners/:id/scheduling', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.updateRunnerSchedulingParams,
    headers: RunnersModel.updateRunnerSchedulingHeaders,
    response: { 200: 'Runner' },
    detail: {
      tags: ['runners'],
      summary: 'Update runner scheduling status',
      operationId: 'updateRunnerScheduling',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/runners/:id/draining', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RunnersModel.updateRunnerDrainingParams,
    headers: RunnersModel.updateRunnerDrainingHeaders,
    response: { 200: 'Runner' },
    detail: {
      tags: ['runners'],
      summary: 'Update runner draining status',
      operationId: 'updateRunnerDraining',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/runners/healthcheck', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RunnerHealthcheck',
    response: { 200: t.Void() },
    detail: {
      tags: ['runners'],
      summary: 'Runner healthcheck',
      description:
        'Endpoint for version 2 runners to send healthcheck and metrics. Updates lastChecked timestamp and runner metrics.',
      operationId: 'runnerHealthcheck',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
