import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  NotAuthorizedExceptionSchema,
  ResourceConflictExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetIdentityPoolRolesResponseSchema,
  GetIdentityPoolRolesInputSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityServiceGetIdentityPoolRolesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
  describeRoute({
    operationId: 'GetIdentityPoolRoles',
    description:
      '<p>Gets the roles for an identity pool.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetIdentityPoolRolesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceConflictExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('AWSCognitoIdentityService.GetIdentityPoolRoles'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetIdentityPoolRolesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
