import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentSchema,
  PolicySchema,
  NotFoundResponse,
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

export const documentsInfoHandler = new Hono().post(
  '/documents.info',
  describeRoute({
    tags: ['Documents'],
    summary: 'Retrieve a document',
    description:
      'Retrieve a document by its `UUID`, `urlId`, or `shareId`. At least one of these parameters must be provided.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(DocumentSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsInfo',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(
          Type.String({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        ),
        shareId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
