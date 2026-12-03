import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  S3BucketDoesNotExistExceptionSchema,
  InsufficientS3BucketPolicyExceptionSchema,
  InvalidS3BucketNameExceptionSchema,
  InvalidS3PrefixExceptionSchema,
  StartQueryResponseSchema,
  StartQueryRequestSchema,
  InvalidQueryStatementExceptionSchema,
  MaxConcurrentQueriesExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
    describeRoute({
      operationId: 'StartQuery',
      description:
        'Starts a CloudTrail Lake query. The required <code>QueryStatement</code> parameter provides your SQL query, enclosed in single quotation marks. Use the optional <code>DeliveryS3Uri</code> parameter to deliver the query results to an S3 bucket.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartQueryResponseSchema) } },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': { schema: resolver(EventDataStoreARNInvalidExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': { schema: resolver(EventDataStoreNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': { schema: resolver(InactiveEventDataStoreExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '484': {
          description: 'InvalidQueryStatementException',
          content: {
            'application/json': { schema: resolver(InvalidQueryStatementExceptionSchema) },
          },
        },
        '485': {
          description: 'MaxConcurrentQueriesException',
          content: {
            'application/json': { schema: resolver(MaxConcurrentQueriesExceptionSchema) },
          },
        },
        '486': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '487': {
          description: 'InvalidS3PrefixException',
          content: { 'application/json': { schema: resolver(InvalidS3PrefixExceptionSchema) } },
        },
        '488': {
          description: 'InvalidS3BucketNameException',
          content: { 'application/json': { schema: resolver(InvalidS3BucketNameExceptionSchema) } },
        },
        '489': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientS3BucketPolicyExceptionSchema) },
          },
        },
        '490': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': { schema: resolver(S3BucketDoesNotExistExceptionSchema) },
          },
        },
        '491': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '492': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '493': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
        ),
      }),
    ),
    validator('json', StartQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
