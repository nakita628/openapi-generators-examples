import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DatasetNameSchema,
  InternalServerExceptionSchema,
  ListModelsRequestSchema,
  ListModelsResponseSchema,
  MaxResultsSchema,
  ModelArnSchema,
  ModelNameSchema,
  ModelStatusSchema,
  ModelSummariesSchema,
  ModelSummarySchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListmodelsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListmodels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DatasetName: DatasetNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListModelsRequest: ListModelsRequestSchema,
    ListModelsResponse: ListModelsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelArn: ModelArnSchema,
    ModelName: ModelNameSchema,
    ModelStatus: ModelStatusSchema,
    ModelSummaries: ModelSummariesSchema,
    ModelSummary: ModelSummarySchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListModels',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwslookoutequipmentfrontendserviceListmodelsModel.ListModelsQuery,
      headers: XAmzTargetAwslookoutequipmentfrontendserviceListmodelsModel.ListModelsHeaders,
      body: 'ListModelsRequest',
      response: {
        200: 'ListModelsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Generates a list of all models in the account, including model name and ARN, dataset, and status. ',
        operationId: 'ListModels',
      },
    },
  )
