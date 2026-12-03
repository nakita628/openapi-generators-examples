import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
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

export const documentsSearchTitlesHandler = new Hono().post(
  '/documents.search_titles',
  describeRoute({
    tags: ['Documents'],
    summary: 'Search document titles',
    description:
      'This method allows you to search document titles with keywords. Unlike documents.search, this only searches titles and returns faster results.',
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
    operationId: 'documentsSearchTitles',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        Type.Object({
          query: Type.String({ description: 'Search query to match against document titles' }),
          filters: Type.Optional(
            Type.Array(DocumentFilterSchema, {
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            }),
          ),
          collectionId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          userId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Filter results based on user. Deprecated – prefer the `filters` parameter.',
              deprecated: true,
            }),
          ),
          documentId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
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
          dateFilter: Type.Optional(
            Type.Union(
              [
                Type.Literal('day'),
                Type.Literal('week'),
                Type.Literal('month'),
                Type.Literal('year'),
              ],
              {
                description:
                  'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
                deprecated: true,
              },
            ),
          ),
          shareId: Type.Optional(
            Type.String({
              description:
                'Filter results for the collection or document referenced by the shareId',
            }),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('relevance'),
                Type.Literal('createdAt'),
                Type.Literal('updatedAt'),
                Type.Literal('title'),
              ],
              { description: 'Specifies the attributes by which search results will be sorted' },
            ),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
              description: 'Specifies the sort order with respect to sort field',
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
