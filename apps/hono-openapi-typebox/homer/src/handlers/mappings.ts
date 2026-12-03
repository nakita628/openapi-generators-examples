import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdResponseSchema,
  MappingSchemaSchema,
  MappingResponseSchema,
  MappingListResponseSchema,
  MappingFieldsResponseSchema,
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

export const mappingsHandler = new Hono()
  .get(
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'List mappings',
      operationId: 'mappingsList',
      responses: {
        '200': {
          description: 'Mappings',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MappingListResponseSchema)) },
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
    '/mappings',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Create mapping (admin)',
      operationId: 'mappingsCreate',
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
    validator('json', toStandardSchemaV1(MappingSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping by ID',
      operationId: 'mappingsGet',
      responses: {
        '200': {
          description: 'Mapping',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MappingResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mappingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Update mapping (admin)',
      operationId: 'mappingsUpdate',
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
    validator('param', toStandardSchemaV1(Type.Object({ mappingId: Type.String() }))),
    validator('json', toStandardSchemaV1(MappingSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mappings/:mappingId',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Delete mapping (admin)',
      operationId: 'mappingsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mappingId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mappings/fields',
    describeRoute({
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      operationId: 'mappingsFieldsList',
      responses: {
        '200': {
          description: 'Fields',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MappingFieldsResponseSchema)),
            },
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
          hepid: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          profile: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
