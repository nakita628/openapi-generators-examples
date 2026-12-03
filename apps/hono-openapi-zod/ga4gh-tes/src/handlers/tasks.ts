import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        name_prefix: z.string().exactOptional(),
        state: TesStateSchema.exactOptional(),
        tag_key: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tag_value: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({ view: z.enum(['MINIMAL', 'BASIC', 'FULL']).default('MINIMAL').exactOptional() }),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
