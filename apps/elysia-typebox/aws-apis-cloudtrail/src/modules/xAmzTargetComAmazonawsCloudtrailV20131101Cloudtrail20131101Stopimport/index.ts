import { Elysia } from 'elysia'
import {
  DateSchema,
  EventDataStoreArnSchema,
  ImportDestinationsSchema,
  ImportNotFoundExceptionSchema,
  ImportSourceSchema,
  ImportStatisticsSchema,
  ImportStatusSchema,
  InvalidParameterExceptionSchema,
  LongSchema,
  OperationNotPermittedExceptionSchema,
  S3ImportSourceSchema,
  StopImportRequestSchema,
  StopImportResponseSchema,
  StringSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StopimportModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Stopimport = new Elysia()
  .model({
    Date: DateSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    ImportDestinations: ImportDestinationsSchema,
    ImportNotFoundException: ImportNotFoundExceptionSchema,
    ImportSource: ImportSourceSchema,
    ImportStatistics: ImportStatisticsSchema,
    ImportStatus: ImportStatusSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Long: LongSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    S3ImportSource: S3ImportSourceSchema,
    StopImportRequest: StopImportRequestSchema,
    StopImportResponse: StopImportResponseSchema,
    String: StringSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StopImport',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101StopimportModel.StopImportHeaders,
      body: 'StopImportRequest',
      response: {
        200: 'StopImportResponse',
        480: 'ImportNotFoundException',
        481: 'InvalidParameterException',
        482: 'OperationNotPermittedException',
        483: 'UnsupportedOperationException',
      },
      detail: { tags: [], description: ' Stops a specified import. ', operationId: 'StopImport' },
    },
  )
