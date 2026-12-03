import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
      description: 'Get all tasks',
      operationId: 'getAllTasks',
      responses: { '200': { description: '' } },
      summary: 'Get all tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uids: Type.Optional(Type.String({ examples: ['3'] })),
          indexUids: Type.Optional(Type.String({ examples: ['books'] })),
          types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
          statuses: Type.Optional(Type.String({ examples: ['failed'] })),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          canceledBy: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ examples: ['2'] })),
          from: Type.Optional(Type.String({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tasks',
    describeRoute({
      description: 'Delete tasks',
      operationId: 'deleteTasks',
      responses: { '200': { description: '' } },
      summary: 'Delete tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uids: Type.Optional(Type.String()),
          indexUids: Type.Optional(Type.String({ examples: ['books'] })),
          types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
          statuses: Type.Optional(Type.String({ examples: ['failed'] })),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          canceledBy: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ examples: ['2'] })),
          from: Type.Optional(Type.String({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/0',
    describeRoute({
      description: 'Get one task',
      operationId: 'getOneTask',
      responses: { '200': { description: '' } },
      summary: 'Get one task',
      tags: ['Tasks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/cancel',
    describeRoute({
      description: 'Cancel tasks',
      operationId: 'cancelTasks',
      responses: { '200': { description: '' } },
      summary: 'Cancel tasks',
      tags: ['Tasks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uids: Type.Optional(Type.String()),
          indexUids: Type.Optional(Type.String({ examples: ['books'] })),
          types: Type.Optional(Type.String({ examples: ['documentAdditionOrUpdate'] })),
          statuses: Type.Optional(Type.String({ examples: ['failed'] })),
          beforeEnqueuedAt: Type.Optional(Type.String()),
          afterEnqueuedAt: Type.Optional(Type.String()),
          beforeStartedAt: Type.Optional(Type.String()),
          afterStartedAt: Type.Optional(Type.String()),
          beforeFinishedAt: Type.Optional(Type.String()),
          afterFinishedAt: Type.Optional(Type.String()),
          canceledBy: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String({ examples: ['2'] })),
          from: Type.Optional(Type.String({ examples: ['10'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
