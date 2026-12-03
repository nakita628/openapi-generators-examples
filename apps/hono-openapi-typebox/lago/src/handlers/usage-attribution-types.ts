import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypesPaginatedSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypeUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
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

export const usageAttributionTypesHandler = new Hono()
  .get(
    '/usage_attribution_types',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'List all usage attribution types',
      description: 'This endpoint retrieves all the usage attribution types of the organization.',
      operationId: 'findAllUsageAttributionTypes',
      responses: {
        '200': {
          description: 'List of usage attribution types',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageAttributionTypesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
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
          per_page: Type.Optional(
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
          role: Type.Optional(UsageAttributionTypeRoleEnumSchema),
          search_term: Type.Optional(Type.String({ examples: ['team'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/usage_attribution_types',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Create a usage attribution type',
      description:
        'This endpoint creates a usage attribution type. A usage attribution type is a level of the account tree that usage can be attributed to, based on the keys of the event properties.',
      operationId: 'createUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageAttributionTypeSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UsageAttributionTypeCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Retrieve a usage attribution type',
      description: 'This endpoint retrieves an existing usage attribution type by its code.',
      operationId: 'findUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageAttributionTypeSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['team'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Update a usage attribution type',
      description:
        'This endpoint updates an existing usage attribution type. Only the fields present in the payload are updated. Once usage is attributed to the type, only its `name`, `description` and `attribution_keys` can be changed.',
      operationId: 'updateUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type updated',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageAttributionTypeSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['team'] }) })),
    ),
    validator('json', toStandardSchemaV1(UsageAttributionTypeUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/usage_attribution_types/:code',
    describeRoute({
      tags: ['usage_attribution_types'],
      summary: 'Delete a usage attribution type',
      description:
        'This endpoint deletes an existing usage attribution type, along with the attribution values recorded for it. Its children are kept.',
      operationId: 'destroyUsageAttributionType',
      responses: {
        '200': {
          description: 'Usage attribution type deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UsageAttributionTypeSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['team'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
