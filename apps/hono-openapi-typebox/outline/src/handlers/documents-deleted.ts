import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  DocumentsDeletedFilterSchema,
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

export const documentsDeletedHandler = new Hono().post(
  '/documents.deleted',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all deleted documents',
    description:
      'This method will list all deleted documents belonging to the workspace that the current user has access to.',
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
    operationId: 'documentsDeleted',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          filters: Type.Optional(
            Type.Array(DocumentsDeletedFilterSchema, {
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
