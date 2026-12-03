import { Elysia } from 'elysia'
import {
  DateSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  ImportDestinationsSchema,
  ImportStatusSchema,
  ImportsListSchema,
  ImportsListItemSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListImportsMaxResultsCountSchema,
  ListImportsRequestSchema,
  ListImportsResponseSchema,
  OperationNotPermittedExceptionSchema,
  PaginationTokenSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listimports = new Elysia()
  .model({
    Date: DateSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    ImportDestinations: ImportDestinationsSchema,
    ImportStatus: ImportStatusSchema,
    ImportsList: ImportsListSchema,
    ImportsListItem: ImportsListItemSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListImportsMaxResultsCount: ListImportsMaxResultsCountSchema,
    ListImportsRequest: ListImportsRequestSchema,
    ListImportsResponse: ListImportsResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportsModel.ListImportsQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportsModel.ListImportsHeaders,
      body: 'ListImportsRequest',
      response: {
        200: 'ListImportsResponse',
        480: 'EventDataStoreARNInvalidException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterException',
        483: 'OperationNotPermittedException',
        484: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description:
          ' Returns information on all imports, or a select set of imports by <code>ImportStatus</code> or <code>Destination</code>. ',
        operationId: 'ListImports',
      },
    },
  )
