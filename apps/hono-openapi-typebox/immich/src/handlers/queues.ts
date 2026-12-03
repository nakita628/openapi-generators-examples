import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  QueueDeleteDtoSchema,
  QueueJobResponseDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueResponseDtoSchema,
  QueueUpdateDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const queuesHandler = new Hono()
  .get(
    '/queues',
    describeRoute({
      description: 'Retrieves a list of queues.',
      operationId: 'getQueues',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(QueueResponseDtoSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QueueResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a queue',
      tags: ['Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: QueueNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/queues/:name',
    describeRoute({
      description: 'Change the paused status of a specific queue.',
      operationId: 'updateQueue',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QueueResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a queue',
      tags: ['Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: QueueNameSchema }))),
    validator('json', toStandardSchemaV1(QueueUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    describeRoute({
      description: 'Retrieves a list of queue jobs from the specified queue.',
      operationId: 'getQueueJobs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(QueueJobResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve queue jobs',
      tags: ['Queues'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: QueueNameSchema }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Array(QueueJobStatusSchema)) })),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: QueueNameSchema }))),
    validator('json', toStandardSchemaV1(QueueDeleteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
