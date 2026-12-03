import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  ResourceTypeNotSupportedExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyRequestSchema,
  ResourceARNNotValidExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
    describeRoute({
      operationId: 'DeleteResourcePolicy',
      description: ' Deletes the resource-based policy attached to the CloudTrail channel. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteResourcePolicyResponseSchema)),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourcePolicyNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourcePolicyNotFoundExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteResourcePolicy',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeleteResourcePolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
