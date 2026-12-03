import { Elysia } from 'elysia'
import {
  DateSchema,
  ImportFailureListSchema,
  ImportFailureListItemSchema,
  ImportFailureStatusSchema,
  InvalidNextTokenExceptionSchema,
  ListImportFailuresMaxResultsCountSchema,
  ListImportFailuresRequestSchema,
  ListImportFailuresResponseSchema,
  OperationNotPermittedExceptionSchema,
  PaginationTokenSchema,
  StringSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportfailuresModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listimportfailures =
  new Elysia()
    .model({
      Date: DateSchema,
      ImportFailureList: ImportFailureListSchema,
      ImportFailureListItem: ImportFailureListItemSchema,
      ImportFailureStatus: ImportFailureStatusSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      ListImportFailuresMaxResultsCount: ListImportFailuresMaxResultsCountSchema,
      ListImportFailuresRequest: ListImportFailuresRequestSchema,
      ListImportFailuresResponse: ListImportFailuresResponseSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      PaginationToken: PaginationTokenSchema,
      String: StringSchema,
      UUID: UUIDSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportfailuresModel.ListImportFailuresQuery,
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListimportfailuresModel.ListImportFailuresHeaders,
        body: 'ListImportFailuresRequest',
        response: {
          200: 'ListImportFailuresResponse',
          480: 'InvalidNextTokenException',
          481: 'OperationNotPermittedException',
          482: 'UnsupportedOperationException',
        },
        detail: {
          tags: [],
          description: ' Returns a list of failures for the specified import. ',
          operationId: 'ListImportFailures',
        },
      },
    )
