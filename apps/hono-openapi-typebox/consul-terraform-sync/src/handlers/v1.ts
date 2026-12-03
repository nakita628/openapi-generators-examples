import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClusterStatusResponseSchema,
  TaskRequestSchema,
  TasksResponseSchema,
  TaskResponseSchema,
  TaskDeleteResponseSchema,
  ErrorResponseSchema,
  HealthCheckResponseSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/status/cluster',
    describeRoute({
      summary: 'Gets cluster status when CTS is configured with high availability',
      operationId: 'getClusterStatus',
      tags: ['status', 'enterprise'],
      description:
        'CTS Enterprise Only. Checks the current status of the CTS cluster and returns a list of cluster members and their associated metadata',
      responses: {
        '200': {
          description: 'Status of cluster members',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClusterStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health',
    describeRoute({
      summary: 'Gets health status',
      operationId: 'getHealth',
      tags: ['health'],
      description: 'Checks the health of CTS',
      responses: {
        '200': {
          description: 'CTS is healthy',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckResponseSchema)) },
          },
        },
        default: {
          description: 'CTS is unhealthy',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks',
    describeRoute({
      summary: 'Gets all tasks',
      operationId: 'getAllTasks',
      description: 'Retrieves information for all tasks',
      tags: ['tasks'],
      responses: {
        '200': {
          description: 'Tasks retrieved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TasksResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tasks',
    describeRoute({
      summary: 'Creates a new task',
      operationId: 'createTask',
      tags: ['tasks'],
      description: 'Creates a new task\n',
      responses: {
        '200': {
          description: 'Task response with inspection, task not created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        '201': {
          description: 'Task response, task is created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          run: Type.Optional(Type.Union([Type.Literal('now'), Type.Literal('inspect')])),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tasks/:name',
    describeRoute({
      summary: 'Gets a task by name',
      operationId: 'getTaskByName',
      description: 'Retrieves information for a single task based on the name provided',
      tags: ['tasks'],
      responses: {
        '200': {
          description: 'Task retrieved',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ examples: ['taskA'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tasks/:name',
    describeRoute({
      summary: 'Marks a task for deletion',
      operationId: 'deleteTaskByName',
      description:
        'Marks a single task for deletion based on the name provided. The task will be\ndeleted once it is not running.\n',
      tags: ['tasks'],
      responses: {
        '202': {
          description: 'Task marked for deletion',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TaskDeleteResponseSchema)),
              example: { request_id: 'bb63cd70-8f45-4f42-b27b-bc2a6f4931e6' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String({ examples: ['taskA'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
