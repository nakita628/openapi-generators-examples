import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  UpdateTopicOptionsSchema,
  UpdateTopicResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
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

export const topicsHandler = new Hono()
  .get(
    '/topics',
    describeRoute({
      operationId: 'topics/list',
      tags: ['Topics'],
      summary: 'Retrieve a list of topics',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTopicsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/topics',
    describeRoute({
      operationId: 'topics/create',
      tags: ['Topics'],
      summary: 'Create a new topic',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateTopicOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/get',
      tags: ['Topics'],
      summary: 'Retrieve a single topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/remove',
      tags: ['Topics'],
      summary: 'Remove an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/topics/:id',
    describeRoute({
      operationId: 'topics/update',
      tags: ['Topics'],
      summary: 'Update an existing topic',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTopicResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTopicOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
