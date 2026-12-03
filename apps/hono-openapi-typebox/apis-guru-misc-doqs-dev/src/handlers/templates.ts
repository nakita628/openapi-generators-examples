import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BodyCreateSchema,
  FillTemplateRequestSchema,
  ResponseErrorSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  UpdateTemplateRequestSchema,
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
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ResponseOkListAppsApiRoutesTemplatesTemplateSchema),
              ),
            },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'List ',
      tags: ['Templates'],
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
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    describeRoute({
      operationId: 'create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkTemplateSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Create',
      tags: ['Templates'],
    }),
    validator('form', toStandardSchemaV1(BodyCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id',
    describeRoute({
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkTemplateSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get Template',
      tags: ['Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/:id',
    describeRoute({
      operationId: 'update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkTemplateSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Update',
      tags: ['Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:id',
    describeRoute({
      operationId: 'delete__templates__id__delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkNoneTypeSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Delete ',
      tags: ['Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:id/file',
    describeRoute({
      operationId: 'get_file_templates__id__file_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseOkHttpUrlSchema)) },
          },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get File',
      tags: ['Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:id/fill',
    describeRoute({
      operationId: 'fill',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} } },
          description: 'Successful Response',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Client Error',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseErrorSchema)) },
          },
          description: 'Server Error',
        },
      },
      summary: 'Fill',
      tags: ['Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(FillTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
