import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeMappedResourceConfigurationOutputSchema,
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

export const describeMappedResourceConfigurationHandler = new Hono().post(
  '/describeMappedResourceConfiguration',
  describeRoute({
    operationId: 'DescribeMappedResourceConfiguration',
    description:
      '<p>Returns the most current information about the stream. Either streamName or streamARN should be provided in the input.</p> <p>Returns the most current information about the stream. The <code>streamName</code> or <code>streamARN</code> should be provided in the input.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeMappedResourceConfigurationOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '483': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        StreamName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9_.-]+',
            minLength: 1,
            maxLength: 256,
            description: 'The name of the stream.',
          }),
        ),
        StreamARN: Type.Optional(
          Type.String({
            pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
            minLength: 1,
            maxLength: 1024,
            description: 'The Amazon Resource Name (ARN) of the stream.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1,
            description: 'The maximum number of results to return in the response.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9+/=]*',
            minLength: 0,
            maxLength: 512,
            description:
              'The token to provide in your next request, to get another batch of results.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
