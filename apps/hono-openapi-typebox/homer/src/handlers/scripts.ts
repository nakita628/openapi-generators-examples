import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  HepScriptUpsertSchema,
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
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

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'List HEP scripts',
      operationId: 'scriptsList',
      responses: {
        '200': {
          description: 'List of HEP scripts',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HepScriptListResponseSchema)),
            },
          },
        },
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
          'filter[profile]': Type.Optional(Type.String()),
          'filter[type]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create HEP script (admin)',
      operationId: 'scriptsCreate',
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
    validator('json', toStandardSchemaV1(HepScriptUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get HEP script by ID',
      operationId: 'scriptsGet',
      responses: {
        '200': {
          description: 'HEP script',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HepScriptResponseSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update HEP script (admin)',
      operationId: 'scriptsUpdate',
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
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    validator('json', toStandardSchemaV1(HepScriptUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete HEP script (admin)',
      operationId: 'scriptsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
