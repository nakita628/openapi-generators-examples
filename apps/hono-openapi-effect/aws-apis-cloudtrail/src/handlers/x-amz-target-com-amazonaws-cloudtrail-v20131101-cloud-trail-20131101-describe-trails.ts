import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  DescribeTrailsResponseSchema,
  DescribeTrailsRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
    describeRoute({
      operationId: 'DescribeTrails',
      description:
        'Retrieves settings for one or more trails associated with the current region for your account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeTrailsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema),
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
          'x-amz-target': Schema.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeTrailsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
