import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceARNNotValidExceptionSchema,
  PutResourcePolicyResponseSchema,
  PutResourcePolicyRequestSchema,
  ResourcePolicyNotValidExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
    describeRoute({
      operationId: 'PutResourcePolicy',
      description:
        ' Attaches a resource-based permission policy to a CloudTrail channel that is used for an integration with an event source outside of Amazon Web Services. For more information about resource-based policies, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/security_iam_resource-based-policy-examples.html">CloudTrail resource-based policy examples</a> in the <i>CloudTrail User Guide</i>. ',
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
          description: 'ResourceARNNotValidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceARNNotValidExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourcePolicyNotValidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourcePolicyNotValidExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceTypeNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceTypeNotSupportedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '485': {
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
          'x-amz-target': Schema.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutResourcePolicy',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
