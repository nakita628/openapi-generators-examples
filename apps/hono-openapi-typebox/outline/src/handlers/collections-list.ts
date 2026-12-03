import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  CollectionFilterSchema,
  CollectionSchema,
  CollectionStatusSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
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

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collections',
    description: 'List all collections that the authenticated user has access to.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(CollectionSchema)),
                  pagination: Type.Optional(PaginationSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsList',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          filters: Type.Optional(
            Type.Array(CollectionFilterSchema, {
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `query` or `statusFilter` parameters.',
            }),
          ),
          query: Type.Optional(
            Type.String({
              description:
                'If set, will filter the results by collection name. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          statusFilter: Type.Optional(
            Type.Array(CollectionStatusSchema, {
              description:
                'An optional array of statuses to filter by. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
