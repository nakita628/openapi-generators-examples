import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AddCommentRequestSchema, EditTaskRequestSchema, NewTaskRequestSchema } from '../components'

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
      deprecated: false,
      description:
        'This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.',
      operationId: 'Listtasksbyassignee',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'List tasks',
      tags: ['Task'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'assignee.email': Type.Optional(Type.String({ examples: ['{{assigneeEmail}}'] })),
          'target.id': Type.Optional(Type.String({ examples: ['{{targetId}}'] })),
          context: Type.Optional(Type.String({ examples: ['{{context}}'] })),
          page: Type.Optional(Type.String({ examples: ['{{page}}'] })),
          perPage: Type.Optional(Type.String({ examples: ['{{desired number per page}}'] })),
          status: Type.Optional(Type.String({ examples: ['open'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks',
    describeRoute({
      deprecated: false,
      description: 'Creates a new task in VTEX DO.',
      operationId: 'NewTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Create Task',
      tags: ['Task'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NewTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a given task, filtering by `taskId`.',
      operationId: 'GetTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Retrieve Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId',
    describeRoute({
      deprecated: false,
      description: "Updates a given task's status, for example, filtering by `taskId`.",
      operationId: 'EditTask',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Update Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EditTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/comments',
    describeRoute({
      deprecated: false,
      description: 'Adds a comment to a given task, filtering by `taskId`.',
      operationId: 'AddComment',
      responses: {
        '200': { content: { 'application/json': { example: {}, schema: {} } }, description: 'OK' },
      },
      summary: 'Add Comment on a Task',
      tags: ['Task'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ taskId: Type.String({ examples: ['123456abc'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddCommentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
