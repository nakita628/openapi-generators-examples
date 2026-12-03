import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  NameAvailabilityExceptionSchema,
  ReservedNameExceptionSchema,
  CreateUserResponseSchema,
  CreateUserRequestSchema,
  InvalidPasswordExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateUser',
  describeRoute({
    operationId: 'CreateUser',
    description:
      'Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateUserResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryServiceAuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DirectoryServiceAuthenticationFailedExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidPasswordException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPasswordExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'NameAvailabilityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameAvailabilityExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ReservedNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReservedNameExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.CreateUser'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateUserRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
