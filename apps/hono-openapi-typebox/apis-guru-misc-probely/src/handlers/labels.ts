import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LabelSchema,
  IdSchema,
  BadRequestErrorResponse,
  LabelResponse,
  LabelListResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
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

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    describeRoute({
      responses: { '200': LabelListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List labels',
      tags: ['Labels'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/labels/',
    describeRoute({
      responses: {
        '201': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      summary: 'Create label',
      tags: ['Labels'],
    }),
    validator('json', toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve framework',
      tags: ['Labels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update label',
      tags: ['Labels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id/',
    describeRoute({
      responses: { '204': NoContentResponse, '401': UnauthorizedErrorResponse },
      summary: 'Delete label',
      tags: ['Labels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update',
      tags: ['Labels'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator('json', toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
