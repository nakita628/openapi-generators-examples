import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetRoleCredentialsResponseSchema,
  InvalidRequestExceptionSchema,
  UnauthorizedExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const federationHandler = new Hono().get(
  '/federation/credentials#role_name&account_id&x-amz-sso_bearer_token',
  describeRoute({
    operationId: 'GetRoleCredentials',
    description:
      'Returns the STS short-term credentials for a given role name that is assigned to the user.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetRoleCredentialsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnauthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ role_name: Schema.String, account_id: Schema.String }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-sso_bearer_token': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
