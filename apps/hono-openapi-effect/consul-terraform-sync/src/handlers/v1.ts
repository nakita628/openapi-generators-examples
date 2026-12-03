import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClusterStatusResponseSchema,
  TaskRequestSchema,
  TasksResponseSchema,
  TaskResponseSchema,
  TaskDeleteResponseSchema,
  ErrorResponseSchema,
  HealthCheckResponseSchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(ClusterStatusResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthCheckResponseSchema)),
            },
          },
        },
        default: {
          description: 'CTS is unhealthy',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HealthCheckResponseSchema)),
            },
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TasksResponseSchema)),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        '201': {
          description: 'Task response, task is created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ run: Schema.optionalKey(Schema.Literals(['now', 'inspect'])) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaskRequestSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TaskResponseSchema)) },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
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
              schema: resolver(Schema.toStandardSchemaV1(TaskDeleteResponseSchema)),
              example: { request_id: 'bb63cd70-8f45-4f42-b27b-bc2a6f4931e6' },
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ jsonSchemaExamples: ['taskA'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
