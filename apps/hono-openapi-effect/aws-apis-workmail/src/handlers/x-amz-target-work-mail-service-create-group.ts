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
  CreateGroupResponseSchema,
  CreateGroupRequestSchema,
  ReservedNameExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateGroup',
  describeRoute({
    operationId: 'CreateGroup',
    description:
      'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateGroupResponseSchema)),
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
        description: 'NameAvailabilityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameAvailabilityExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ReservedNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReservedNameExceptionSchema)),
          },
        },
      },
      '487': {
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
        'x-amz-target': Schema.Literal('WorkMailService.CreateGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateGroupRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
