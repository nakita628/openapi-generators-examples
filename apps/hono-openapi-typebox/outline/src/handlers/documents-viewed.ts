import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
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

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all recently viewed documents',
    description: 'This method will list all documents recently viewed by the current user.',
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
    operationId: 'documentsViewed',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        Type.Object({
          sort: Type.Optional(
            Type.Union([Type.Literal('updatedAt'), Type.Literal('createdAt')], {
              description:
                'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
              default: 'updatedAt',
            }),
          ),
          direction: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
              examples: ['DESC'],
              default: 'DESC',
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
