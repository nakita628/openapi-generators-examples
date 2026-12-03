import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JobCreateDtoSchema,
  QueueCommandDtoSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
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
              schema: resolver(toStandardSchemaV1(QueuesResponseLegacyDtoSchema)),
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
    validator('json', toStandardSchemaV1(JobCreateDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(QueueResponseLegacyDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Run jobs',
      tags: ['Jobs', 'Deprecated'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: QueueNameSchema }))),
    validator('json', toStandardSchemaV1(QueueCommandDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
