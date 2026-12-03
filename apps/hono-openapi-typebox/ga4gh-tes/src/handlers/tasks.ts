import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TesCancelTaskResponseSchema,
  TesCreateTaskResponseSchema,
  TesListTasksResponseSchema,
  TesStateSchema,
  TesTaskSchema,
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TesListTasksResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name_prefix: Type.Optional(Type.String()),
          state: Type.Optional(TesStateSchema),
          tag_key: Type.Optional(Type.Array(Type.String())),
          tag_value: Type.Optional(Type.Array(Type.String())),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_token: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union([Type.Literal('MINIMAL'), Type.Literal('BASIC'), Type.Literal('FULL')], {
              default: 'MINIMAL',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TesCreateTaskResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('json', toStandardSchemaV1(TesTaskSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TesTaskSchema)) } },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          view: Type.Optional(
            Type.Union([Type.Literal('MINIMAL'), Type.Literal('BASIC'), Type.Literal('FULL')], {
              default: 'MINIMAL',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TesCancelTaskResponseSchema)),
            },
          },
        },
      },
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
