import { Elysia } from 'elysia'
import {
  DeliveryS3UriSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  InsufficientS3BucketPolicyExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidQueryStatementExceptionSchema,
  InvalidS3BucketNameExceptionSchema,
  InvalidS3PrefixExceptionSchema,
  MaxConcurrentQueriesExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  QueryStatementSchema,
  S3BucketDoesNotExistExceptionSchema,
  StartQueryRequestSchema,
  StartQueryResponseSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StartqueryModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Startquery = new Elysia()
  .model({
    DeliveryS3Uri: DeliveryS3UriSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    InsufficientEncryptionPolicyException: InsufficientEncryptionPolicyExceptionSchema,
    InsufficientS3BucketPolicyException: InsufficientS3BucketPolicyExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidQueryStatementException: InvalidQueryStatementExceptionSchema,
    InvalidS3BucketNameException: InvalidS3BucketNameExceptionSchema,
    InvalidS3PrefixException: InvalidS3PrefixExceptionSchema,
    MaxConcurrentQueriesException: MaxConcurrentQueriesExceptionSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    QueryStatement: QueryStatementSchema,
    S3BucketDoesNotExistException: S3BucketDoesNotExistExceptionSchema,
    StartQueryRequest: StartQueryRequestSchema,
    StartQueryResponse: StartQueryResponseSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StartqueryModel.StartQueryHeaders,
      body: 'StartQueryRequest',
      response: {
        200: 'StartQueryResponse',
        480: 'EventDataStoreARNInvalidException',
        481: 'EventDataStoreNotFoundException',
        482: 'InactiveEventDataStoreException',
        483: 'InvalidParameterException',
        484: 'InvalidQueryStatementException',
        485: 'MaxConcurrentQueriesException',
        486: 'InsufficientEncryptionPolicyException',
        487: 'InvalidS3PrefixException',
        488: 'InvalidS3BucketNameException',
        489: 'InsufficientS3BucketPolicyException',
        490: 'S3BucketDoesNotExistException',
        491: 'OperationNotPermittedException',
        492: 'UnsupportedOperationException',
        493: 'NoManagementAccountSLRExistsException',
      },
      detail: {
        tags: [],
        description:
          'Starts a CloudTrail Lake query. The required <code>QueryStatement</code> parameter provides your SQL query, enclosed in single quotation marks. Use the optional <code>DeliveryS3Uri</code> parameter to deliver the query results to an S3 bucket.',
        operationId: 'StartQuery',
      },
    },
  )
