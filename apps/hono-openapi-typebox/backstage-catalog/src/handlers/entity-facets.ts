import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonObjectSchema, EntityFacetsResponseSchema, ErrorResponseResponse } from '../components'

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

export const entityFacetsHandler = new Hono()
  .get(
    '/entity-facets',
    describeRoute({
      operationId: 'GetEntityFacets',
      tags: ['Entity'],
      description: 'Get all entity facets that match the given filters.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityFacetsResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          facet: Type.Array(Type.String()),
          filter: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entity-facets',
    describeRoute({
      operationId: 'QueryEntityFacetsByPredicate',
      tags: ['Entity'],
      description: 'Get entity facets using predicate-based filters.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EntityFacetsResponseSchema)),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ facets: Type.Array(Type.String()), query: Type.Optional(JsonObjectSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
