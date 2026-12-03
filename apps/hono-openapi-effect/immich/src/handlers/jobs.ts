import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  JobCreateDtoSchema,
  QueueCommandDtoSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      deprecated: true,
      description: 'Retrieve the counts of the current queue, as well as the current status.',
      operationId: 'getQueuesLegacy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueuesResponseLegacyDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve queue counts and status',
      tags: ['Jobs', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs',
    describeRoute({
      description:
        'Run a specific job. Most jobs are queued automatically, but this endpoint allows for manual creation of a handful of jobs, including various cleanup tasks, as well as creating a new database backup.',
      operationId: 'createJob',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a manual job',
      tags: ['Jobs'],
    }),
    validator('json', Schema.toStandardSchemaV1(JobCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/jobs/:name',
    describeRoute({
      deprecated: true,
      description:
        'Queue all assets for a specific job type. Defaults to only queueing assets that have not yet been processed, but the force command can be used to re-process all assets.',
      operationId: 'runQueueCommandLegacy',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueueResponseLegacyDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Run jobs',
      tags: ['Jobs', 'Deprecated'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: QueueNameSchema }))),
    validator('json', Schema.toStandardSchemaV1(QueueCommandDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
