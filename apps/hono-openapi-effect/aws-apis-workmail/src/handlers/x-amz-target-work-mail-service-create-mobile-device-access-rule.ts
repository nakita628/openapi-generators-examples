import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  LimitExceededExceptionSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
  CreateMobileDeviceAccessRuleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
  describeRoute({
    operationId: 'CreateMobileDeviceAccessRule',
    description: 'Creates a new mobile device access rule for the specified WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateMobileDeviceAccessRuleResponseSchema)),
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
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.CreateMobileDeviceAccessRule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateMobileDeviceAccessRuleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
