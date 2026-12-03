import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  CreateAliasResponseSchema,
  CreateAliasRequestSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAlias',
  describeRoute({
    operationId: 'CreateAlias',
    description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateAliasResponseSchema)),
          },
        },
      },
      '480': {
        description: 'EmailAddressInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmailAddressInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'EntityStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityStateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'MailDomainNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'MailDomainStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.CreateAlias'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateAliasRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
