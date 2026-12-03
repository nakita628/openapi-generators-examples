import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  DocumentFilterSchema,
  DocumentSchema,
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

export const documentsListHandler = new Hono().post(
  '/documents.list',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all documents',
    description:
      'This method will list all published documents and draft documents belonging to the current user.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(DocumentSchema)),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                  pagination: Type.Optional(PaginationSchema),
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
    operationId: 'documentsList',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          filters: Type.Optional(
            Type.Array(DocumentFilterSchema, {
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
            }),
          ),
          collectionId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          userId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          backlinkDocumentId: Type.Optional(Type.String({ format: 'uuid' })),
          parentDocumentId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          statusFilter: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('draft'),
                Type.Literal('archived'),
                Type.Literal('published'),
              ]),
              {
                description:
                  'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
                deprecated: true,
              },
            ),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
