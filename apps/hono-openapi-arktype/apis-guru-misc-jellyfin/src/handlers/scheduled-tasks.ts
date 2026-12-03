import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProblemDetailsSchema, TaskInfoSchema, TaskTriggerInfoSchema } from '../components'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    describeRoute({
      operationId: 'GetTasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TaskInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(TaskInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(TaskInfoSchema).array()),
            },
          },
          description: 'Scheduled tasks retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get tasks.',
      tags: ['ScheduledTasks'],
    }),
    validator(
      'query',
      type({
        'isHidden?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter tasks that are hidden, or not.'),
        ),
        'isEnabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional filter tasks that are enabled, or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    describeRoute({
      operationId: 'StartTask',
      responses: {
        '204': { description: 'Task started.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Task not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Start specified task.',
      tags: ['ScheduledTasks'],
    }),
    validator('param', type({ taskId: type('string').describe('Task Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    describeRoute({
      operationId: 'StopTask',
      responses: {
        '204': { description: 'Task stopped.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Task not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Stop specified task.',
      tags: ['ScheduledTasks'],
    }),
    validator('param', type({ taskId: type('string').describe('Task Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ScheduledTasks/:taskId',
    describeRoute({
      operationId: 'GetTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TaskInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(TaskInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(TaskInfoSchema) },
          },
          description: 'Task retrieved.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Task not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get task by id.',
      tags: ['ScheduledTasks'],
    }),
    validator('param', type({ taskId: type('string').describe('Task Id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    describeRoute({
      operationId: 'UpdateTask',
      responses: {
        '204': { description: 'Task triggers updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Task not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Update specified task triggers.',
      tags: ['ScheduledTasks'],
    }),
    validator('param', type({ taskId: type('string').describe('Task Id.') })),
    validator('json', type(TaskTriggerInfoSchema).array().describe('Triggers.')),
    (c) => { throw new Error('Not implemented') },
  )
