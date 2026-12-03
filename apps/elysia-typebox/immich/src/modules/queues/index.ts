import { Elysia, t } from 'elysia'
import {
  JobNameSchema,
  QueueDeleteDtoSchema,
  QueueJobResponseDtoSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
  QueueStatisticsDtoSchema,
  QueueUpdateDtoSchema,
} from '../../components/schemas'
import { QueuesModel } from './model'

export const queues = new Elysia()
  .model({
    JobName: JobNameSchema,
    QueueDeleteDto: QueueDeleteDtoSchema,
    QueueJobResponseDto: QueueJobResponseDtoSchema,
    QueueName: QueueNameSchema,
    QueueResponseDto: QueueResponseDtoSchema,
    QueueStatisticsDto: QueueStatisticsDtoSchema,
    QueueUpdateDto: QueueUpdateDtoSchema,
  })
  .get('/queues', () => { throw new Error('Not implemented') }, {
    response: { 200: QueuesModel.getQueuesResponse200 },
    detail: {
      tags: ['Queues'],
      summary: 'List all queues',
      description: 'Retrieves a list of queues.',
      operationId: 'getQueues',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/queues/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.getQueueParams,
    response: { 200: 'QueueResponseDto' },
    detail: {
      tags: ['Queues'],
      summary: 'Retrieve a queue',
      description: 'Retrieves a specific queue by its name.',
      operationId: 'getQueue',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/queues/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.updateQueueParams,
    body: 'QueueUpdateDto',
    response: { 200: 'QueueResponseDto' },
    detail: {
      tags: ['Queues'],
      summary: 'Update a queue',
      description: 'Change the paused status of a specific queue.',
      operationId: 'updateQueue',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/queues/:name/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.getQueueJobsParams,
    query: QueuesModel.getQueueJobsQuery,
    response: { 200: QueuesModel.getQueueJobsResponse200 },
    detail: {
      tags: ['Queues'],
      summary: 'Retrieve queue jobs',
      description: 'Retrieves a list of queue jobs from the specified queue.',
      operationId: 'getQueueJobs',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/queues/:name/jobs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QueuesModel.emptyQueueParams,
    body: 'QueueDeleteDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Queues'],
      summary: 'Empty a queue',
      description: 'Removes all jobs from the specified queue.',
      operationId: 'emptyQueue',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
