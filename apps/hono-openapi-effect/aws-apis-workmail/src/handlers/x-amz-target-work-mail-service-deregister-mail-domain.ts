import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeregisterMailDomainResponseSchema,
  DeregisterMailDomainRequestSchema,
  MailDomainInUseExceptionSchema,
  InvalidCustomSesConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeregisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
  describeRoute({
    operationId: 'DeregisterMailDomain',
    description:
      'Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeregisterMailDomainResponseSchema)),
          },
        },
      },
      '480': {
        description: 'MailDomainInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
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
        description: 'InvalidCustomSesConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidCustomSesConfigurationExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('WorkMailService.DeregisterMailDomain'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeregisterMailDomainRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
