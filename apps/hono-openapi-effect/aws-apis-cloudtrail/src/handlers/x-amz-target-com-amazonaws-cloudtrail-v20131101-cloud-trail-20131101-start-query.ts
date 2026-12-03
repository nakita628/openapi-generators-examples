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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartQueryResponseSchema)),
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
          description: 'InvalidQueryStatementException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidQueryStatementExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'MaxConcurrentQueriesException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MaxConcurrentQueriesExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientEncryptionPolicyExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'InvalidS3PrefixException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3PrefixExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidS3BucketNameException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketNameExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InsufficientS3BucketPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InsufficientS3BucketPolicyExceptionSchema),
              ),
            },
          },
        },
        '490': {
          description: 'S3BucketDoesNotExistException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(S3BucketDoesNotExistExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '492': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '493': {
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StartQueryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
