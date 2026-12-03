import { Elysia } from 'elysia'
import {
  DateSchema,
  EventDataStoreArnSchema,
  GetImportRequestSchema,
  GetImportResponseSchema,
  ImportDestinationsSchema,
  ImportNotFoundExceptionSchema,
  ImportSourceSchema,
  ImportStatisticsSchema,
  ImportStatusSchema,
  InvalidParameterExceptionSchema,
  LongSchema,
  OperationNotPermittedExceptionSchema,
  S3ImportSourceSchema,
  StringSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetimportModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Getimport = new Elysia()
  .model({
    Date: DateSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    GetImportRequest: GetImportRequestSchema,
    GetImportResponse: GetImportResponseSchema,
    ImportDestinations: ImportDestinationsSchema,
    ImportNotFoundException: ImportNotFoundExceptionSchema,
    ImportSource: ImportSourceSchema,
    ImportStatistics: ImportStatisticsSchema,
    ImportStatus: ImportStatusSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Long: LongSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    S3ImportSource: S3ImportSourceSchema,
    String: StringSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetImport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GetimportModel.GetImportHeaders,
      body: 'GetImportRequest',
      response: {
        200: 'GetImportResponse',
        480: 'ImportNotFoundException',
        481: 'InvalidParameterException',
        482: 'OperationNotPermittedException',
        483: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: ' Returns information about a specific import. ',
        operationId: 'GetImport',
      },
    },
  )
