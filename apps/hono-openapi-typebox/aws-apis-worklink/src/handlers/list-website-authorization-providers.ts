import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UnauthorizedExceptionSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ListWebsiteAuthorizationProvidersResponseSchema,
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

export const listWebsiteAuthorizationProvidersHandler = new Hono().post(
  '/listWebsiteAuthorizationProviders',
  describeRoute({
    deprecated: true,
    operationId: 'ListWebsiteAuthorizationProviders',
    description:
      'Retrieves a list of website authorization providers associated with a specified fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListWebsiteAuthorizationProvidersResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnauthorizedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedExceptionSchema)) },
        },
      },
      '481': {
        description: 'InternalServerErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerErrorExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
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
        FleetArn: Type.String({
          minLength: 20,
          maxLength: 2048,
          description: 'The ARN of the fleet.',
        }),
        NextToken: Type.Optional(
          Type.String({
            pattern: '[\\w\\-]+',
            minLength: 1,
            maxLength: 4096,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'The maximum number of results to be included in the next page.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
