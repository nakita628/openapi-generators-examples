import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  ResourcePolicyConflictExceptionSchema,
  PutResourcePolicyResponseSchema,
  PutResourcePolicyRequestSchema,
  ResourcePolicyLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmPutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      'Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'ResourcePolicyInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ResourcePolicyInvalidParameterExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'ResourcePolicyLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourcePolicyLimitExceededExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourcePolicyConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourcePolicyConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.PutResourcePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
