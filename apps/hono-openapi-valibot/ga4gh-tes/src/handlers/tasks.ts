import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    describeRoute({
      tags: ['TaskService'],
      summary: 'ListTasks',
      description:
        'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
      operationId: 'ListTasks',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TesListTasksResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        name_prefix: v.optional(v.string()),
        state: v.optional(TesStateSchema),
        tag_key: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tag_value: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        page_token: v.optional(v.string()),
        view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      tags: ['TaskService'],
      summary: 'CreateTask',
      description:
        'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
      operationId: 'CreateTask',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TesCreateTaskResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('json', TesTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:id',
    describeRoute({
      tags: ['TaskService'],
      summary: 'GetTask',
      description: 'Get a single task, based on providing the exact task ID string.',
      operationId: 'GetTask',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TesTaskSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({ view: v.optional(v.picklist(['MINIMAL', 'BASIC', 'FULL']), 'MINIMAL') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:id:cancel',
    describeRoute({
      tags: ['TaskService'],
      summary: 'CancelTask',
      description: 'Cancel a task based on providing an exact task ID.',
      operationId: 'CancelTask',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TesCancelTaskResponseSchema) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
