import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  QueueDeleteDtoSchema,
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get(
    '/queues',
    describeRoute({
      description: 'Retrieves a list of queues.',
      operationId: 'getQueues',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(QueueResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'List all queues',
      tags: ['Queues'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name',
    describeRoute({
      description: 'Retrieves a specific queue by its name.',
      operationId: 'getQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueueResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a queue',
      tags: ['Queues'],
    }),
    validator('param', v.object({ name: QueueNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:name',
    describeRoute({
      description: 'Change the paused status of a specific queue.',
      operationId: 'updateQueue',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueueResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a queue',
      tags: ['Queues'],
    }),
    validator('param', v.object({ name: QueueNameSchema })),
    validator('json', QueueUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    describeRoute({
      description: 'Retrieves a list of queue jobs from the specified queue.',
      operationId: 'getQueueJobs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(QueueJobResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve queue jobs',
      tags: ['Queues'],
    }),
    validator('param', v.object({ name: QueueNameSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueueJobStatusSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    describeRoute({
      description: 'Removes all jobs from the specified queue.',
      operationId: 'emptyQueue',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Empty a queue',
      tags: ['Queues'],
    }),
    validator('param', v.object({ name: QueueNameSchema })),
    validator('json', QueueDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
