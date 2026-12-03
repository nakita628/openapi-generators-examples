import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DatasetNameSchema,
  DatasetStatusSchema,
  DatasetSummariesSchema,
  DatasetSummarySchema,
  InternalServerExceptionSchema,
  ListDatasetsRequestSchema,
  ListDatasetsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListdatasetsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListdatasets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DatasetName: DatasetNameSchema,
    DatasetStatus: DatasetStatusSchema,
    DatasetSummaries: DatasetSummariesSchema,
    DatasetSummary: DatasetSummarySchema,
    InternalServerException: InternalServerExceptionSchema,
    ListDatasetsRequest: ListDatasetsRequestSchema,
    ListDatasetsResponse: ListDatasetsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwslookoutequipmentfrontendserviceListdatasetsModel.ListDatasetsQuery,
      headers: XAmzTargetAwslookoutequipmentfrontendserviceListdatasetsModel.ListDatasetsHeaders,
      body: 'ListDatasetsRequest',
      response: {
        200: 'ListDatasetsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Lists all datasets currently available in your account, filtering on the dataset name. ',
        operationId: 'ListDatasets',
      },
    },
  )
