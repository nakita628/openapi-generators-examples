import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TemplateSchema,
  CreateTemplateRequestSchema,
  CreateTemplateResponseSuccessSchema,
  ListTemplatesResponseSuccessSchema,
  UpdateTemplateOptionsSchema,
  UpdateTemplateResponseSuccessSchema,
  RemoveTemplateResponseSuccessSchema,
  PublishTemplateResponseSuccessSchema,
  DuplicateTemplateResponseSuccessSchema,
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

export const templatesHandler = new Hono()
  .get(
    '/templates',
    describeRoute({
      operationId: 'templates/list',
      tags: ['Templates'],
      summary: 'Retrieve a list of templates',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListTemplatesResponseSuccessSchema)),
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
    '/templates',
    describeRoute({
      operationId: 'templates/create',
      tags: ['Templates'],
      summary: 'Create a template',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTemplateResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/get',
      tags: ['Templates'],
      summary: 'Retrieve a single template',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/remove',
      tags: ['Templates'],
      summary: 'Remove an existing template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoveTemplateResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:id',
    describeRoute({
      operationId: 'templates/update',
      tags: ['Templates'],
      summary: 'Update an existing template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTemplateResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTemplateOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/publish',
    describeRoute({
      operationId: 'templates/publish',
      tags: ['Templates'],
      summary: 'Publish a template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublishTemplateResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/duplicate',
    describeRoute({
      operationId: 'templates/duplicate',
      tags: ['Templates'],
      summary: 'Duplicate a template',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DuplicateTemplateResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
