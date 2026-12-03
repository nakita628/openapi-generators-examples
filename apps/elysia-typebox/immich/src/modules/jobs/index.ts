import { Elysia, t } from 'elysia'
import {
  JobCreateDtoSchema,
  ManualJobNameSchema,
  QueueCommandSchema,
  QueueCommandDtoSchema,
  QueueResponseLegacyDtoSchema,
  QueueStatisticsDtoSchema,
  QueueStatusLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    JobCreateDto: JobCreateDtoSchema,
    ManualJobName: ManualJobNameSchema,
    QueueCommand: QueueCommandSchema,
    QueueCommandDto: QueueCommandDtoSchema,
    QueueResponseLegacyDto: QueueResponseLegacyDtoSchema,
    QueueStatisticsDto: QueueStatisticsDtoSchema,
    QueueStatusLegacyDto: QueueStatusLegacyDtoSchema,
    QueuesResponseLegacyDto: QueuesResponseLegacyDtoSchema,
  })
  .get('/jobs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'QueuesResponseLegacyDto' },
    detail: {
      tags: ['Jobs', 'Deprecated'],
      summary: 'Retrieve queue counts and status',
      description: 'Retrieve the counts of the current queue, as well as the current status.',
      operationId: 'getQueuesLegacy',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JobCreateDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs'],
      summary: 'Create a manual job',
      description:
        'Run a specific job. Most jobs are queued automatically, but this endpoint allows for manual creation of a handful of jobs, including various cleanup tasks, as well as creating a new database backup.',
      operationId: 'createJob',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/jobs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.runQueueCommandLegacyParams,
    body: 'QueueCommandDto',
    response: { 200: 'QueueResponseLegacyDto' },
    detail: {
      tags: ['Jobs', 'Deprecated'],
      summary: 'Run jobs',
      description:
        'Queue all assets for a specific job type. Defaults to only queueing assets that have not yet been processed, but the force command can be used to re-process all assets.',
      operationId: 'runQueueCommandLegacy',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
