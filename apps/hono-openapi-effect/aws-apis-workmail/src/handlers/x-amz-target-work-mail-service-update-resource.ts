import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  NameAvailabilityExceptionSchema,
  UpdateResourceResponseSchema,
  UpdateResourceRequestSchema,
  InvalidConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateResource',
  describeRoute({
    operationId: 'UpdateResource',
    description:
      'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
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
        description: 'InvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidConfigurationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EmailAddressInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EmailAddressInUseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'MailDomainNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'MailDomainStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainStateExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'NameAvailabilityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NameAvailabilityExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.UpdateResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
