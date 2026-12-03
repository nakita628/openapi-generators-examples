import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  GlobalSettingUpsertSchema,
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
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

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'List global settings',
      operationId: 'advancedList',
      responses: {
        '200': {
          description: 'List of global settings',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalSettingListResponseSchema)),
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
          'filter[category]': Type.Optional(Type.String()),
          'filter[param]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create global setting (admin)',
      operationId: 'advancedCreate',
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
    validator('json', toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get global setting by GUID',
      operationId: 'advancedGet',
      responses: {
        '200': {
          description: 'Global setting',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GlobalSettingResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update global setting (admin)',
      operationId: 'advancedUpdate',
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
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    validator('json', toStandardSchemaV1(GlobalSettingUpsertSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete global setting (admin)',
      operationId: 'advancedDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
