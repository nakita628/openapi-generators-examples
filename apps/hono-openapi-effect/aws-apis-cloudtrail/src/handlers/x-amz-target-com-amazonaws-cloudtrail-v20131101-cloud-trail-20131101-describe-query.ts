import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  QueryIdNotFoundExceptionSchema,
  DescribeQueryResponseSchema,
  DescribeQueryRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQueryHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
    describeRoute({
      operationId: 'DescribeQuery',
      description:
        'Returns metadata about a query, including query run time in milliseconds, number of events scanned and matched, and query status. You must specify an ARN for <code>EventDataStore</code>, and a value for <code>QueryID</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DescribeQueryResponseSchema)),
            },
          },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreARNInvalidExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InactiveEventDataStoreExceptionSchema)),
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
          description: 'QueryIdNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryIdNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '487': {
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
