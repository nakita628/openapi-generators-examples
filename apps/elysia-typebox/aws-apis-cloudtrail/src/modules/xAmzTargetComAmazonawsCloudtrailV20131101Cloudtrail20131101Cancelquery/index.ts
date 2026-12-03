import { Elysia } from 'elysia'
import {
  CancelQueryRequestSchema,
  CancelQueryResponseSchema,
  ConflictExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InactiveQueryExceptionSchema,
  InvalidParameterExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  QueryIdNotFoundExceptionSchema,
  QueryStatusSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101CancelqueryModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Cancelquery = new Elysia()
  .model({
    CancelQueryRequest: CancelQueryRequestSchema,
    CancelQueryResponse: CancelQueryResponseSchema,
    ConflictException: ConflictExceptionSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    InactiveQueryException: InactiveQueryExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    QueryIdNotFoundException: QueryIdNotFoundExceptionSchema,
    QueryStatus: QueryStatusSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CancelQuery',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101CancelqueryModel.CancelQueryHeaders,
      body: 'CancelQueryRequest',
      response: {
        200: 'CancelQueryResponse',
        480: 'EventDataStoreARNInvalidException',
        481: 'EventDataStoreNotFoundException',
        482: 'InactiveEventDataStoreException',
        483: 'InactiveQueryException',
        484: 'InvalidParameterException',
        485: 'QueryIdNotFoundException',
        486: 'OperationNotPermittedException',
        487: 'UnsupportedOperationException',
        488: 'NoManagementAccountSLRExistsException',
        489: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          'Cancels a query if the query is not in a terminated state, such as <code>CANCELLED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>FINISHED</code>. You must specify an ARN value for <code>EventDataStore</code>. The ID of the query that you want to cancel is also required. When you run <code>CancelQuery</code>, the query status might show as <code>CANCELLED</code> even if the operation is not yet finished.',
        operationId: 'CancelQuery',
      },
    },
  )
