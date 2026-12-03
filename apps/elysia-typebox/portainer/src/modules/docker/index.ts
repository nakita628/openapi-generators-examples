import { Elysia, t } from 'elysia'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  DockerImagesCountersSchema,
  ImagesImageResponseSchema,
  StatsContainerStatsSchema,
} from '../../components/schemas'
import { DockerModel } from './model'

export const docker = new Elysia()
  .model({
    ContainersContainerGpusResponse: ContainersContainerGpusResponseSchema,
    DockerDashboardResponse: DockerDashboardResponseSchema,
    DockerImagesCounters: DockerImagesCountersSchema,
    ImagesImageResponse: ImagesImageResponseSchema,
    StatsContainerStats: StatsContainerStatsSchema,
  })
  .get('/docker/:environmentId/containers/:containerId/gpus', ({ params }) => { throw new Error('Not implemented') }, {
    params: DockerModel.dockerContainerGpusInspectParams,
    response: {
      200: 'ContainersContainerGpusResponse',
      400: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['docker'],
      summary: 'Fetch container gpus data',
      description: '**Access policy**:',
      operationId: 'dockerContainerGpusInspect',
      security: [{ jwt: [] }],
    },
  })
  .get('/docker/:environmentId/dashboard', ({ params }) => { throw new Error('Not implemented') }, {
    params: DockerModel.dockerDashboardParams,
    response: { 200: 'DockerDashboardResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['docker'],
      summary: 'Get counters for the dashboard',
      description: '**Access policy**: restricted',
      operationId: 'dockerDashboard',
      security: [{ jwt: [] }],
    },
  })
  .get('/docker/:environmentId/images', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DockerModel.dockerImagesListParams,
    query: DockerModel.dockerImagesListQuery,
    response: { 200: DockerModel.dockerImagesListResponse200, 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['docker'],
      summary: 'Fetch images',
      description: '**Access policy**:',
      operationId: 'dockerImagesList',
      security: [{ jwt: [] }],
    },
  })
