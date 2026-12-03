import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  HepsubSchemaSchema,
  HepsubResponseSchema,
  HepsubListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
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

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'List HEP subscriptions',
      operationId: 'hepsubsList',
      responses: {
        '200': {
          description: 'HEP subscriptions',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HepsubListResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[limit]': Type.Optional(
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
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[cursor]': Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          'filter[profile]': Type.Optional(Type.String()),
          'filter[hepid]': Type.Optional(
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
          'filter[hep_alias]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Create HEP subscription (admin)',
      operationId: 'hepsubsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(HepsubSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'HEP subscription by ID',
      operationId: 'hepsubsGet',
      responses: {
        '200': {
          description: 'HEP subscription',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HepsubResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hepsubId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Update HEP subscription (admin)',
      operationId: 'hepsubsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hepsubId: Type.String() }))),
    validator('json', toStandardSchemaV1(HepsubSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Delete HEP subscription (admin)',
      operationId: 'hepsubsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hepsubId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
