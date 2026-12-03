import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  AliasStructSchema,
  AliasListResponseSchema,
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

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'List aliases',
      operationId: 'aliasesList',
      responses: {
        '200': {
          description: 'Aliases',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AliasListResponseSchema)) },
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
          'filter[alias]': Type.Optional(Type.String()),
          'filter[ip]': Type.Optional(Type.String()),
          'filter[capture_id]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Create alias (admin)',
      operationId: 'aliasesCreate',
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
    validator('json', toStandardSchemaV1(AliasStructSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Update alias (admin)',
      operationId: 'aliasesUpdate',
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
    validator('param', toStandardSchemaV1(Type.Object({ aliasId: Type.String() }))),
    validator('json', toStandardSchemaV1(AliasStructSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Delete alias (admin)',
      operationId: 'aliasesDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ aliasId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
