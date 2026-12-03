import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  ApplicationIDsFilterSchema,
  WaveIDsFilterSchema,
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

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description: 'Retrieves all applications or multiple applications by ID.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListApplicationsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        filters: Type.Optional(
          Type.Object(
            {
              applicationIDs: Type.Optional(
                Type.Intersect([
                  ApplicationIDsFilterSchema,
                  Type.Any({ description: 'Filter applications list by application ID.' }),
                ]),
              ),
              isArchived: Type.Optional(
                Type.Intersect([
                  BooleanSchema,
                  Type.Any({ description: 'Filter applications list by archival status.' }),
                ]),
              ),
              waveIDs: Type.Optional(
                Type.Intersect([
                  WaveIDsFilterSchema,
                  Type.Any({ description: 'Filter applications list by wave ID.' }),
                ]),
              ),
            },
            { description: 'Applications list filters.' },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'Maximum results to return when listing applications.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({ minLength: 0, maxLength: 2048, description: 'Request next token.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
