import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottledExceptionSchema,
  PaginationTokenExpiredExceptionSchema,
  GetTagValuesOutputSchema,
  GetTagValuesInputSchema,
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

export const xAmzTargetResourceGroupsTaggingApi20170126GetTagValuesHandler = new Hono().post(
  '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
  describeRoute({
    operationId: 'GetTagValues',
    description:
      '<p>Returns all tag values for the specified key that are used in the specified Amazon Web Services Region for the calling account.</p> <p>This operation supports pagination, where the response can be sent in multiple pages. You should check the <code>PaginationToken</code> response parameter to determine if there are additional results available to return. Repeat the query, passing the <code>PaginationToken</code> response parameter value as an input to the next request until you recieve a <code>null</code> value. A null value for <code>PaginationToken</code> indicates that there are no more results waiting to be returned.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetTagValuesOutputSchema)) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ThrottledException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottledExceptionSchema)) },
        },
      },
      '482': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'PaginationTokenExpiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PaginationTokenExpiredExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ PaginationToken: Type.Optional(Type.String()) })),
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
        'x-amz-target': Type.Literal('ResourceGroupsTaggingAPI_20170126.GetTagValues'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetTagValuesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
