import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  UpdateDefaultMailDomainResponseSchema,
  UpdateDefaultMailDomainRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
  describeRoute({
    operationId: 'UpdateDefaultMailDomain',
    description:
      'Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateDefaultMailDomainResponseSchema)),
          },
        },
      },
      '480': {
        description: 'MailDomainNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'MailDomainStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MailDomainStateExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.UpdateDefaultMailDomain'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateDefaultMailDomainRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
