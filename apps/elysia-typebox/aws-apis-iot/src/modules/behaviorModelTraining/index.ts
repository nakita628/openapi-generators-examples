import { Elysia } from 'elysia'
import {
  BehaviorModelTrainingSummariesSchema,
  BehaviorModelTrainingSummarySchema,
  BehaviorNameSchema,
  DataCollectionPercentageSchema,
  GetBehaviorModelTrainingSummariesResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ModelStatusSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SecurityProfileNameSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { BehaviorModelTrainingModel } from './model'

export const behaviorModelTraining = new Elysia()
  .model({
    BehaviorModelTrainingSummaries: BehaviorModelTrainingSummariesSchema,
    BehaviorModelTrainingSummary: BehaviorModelTrainingSummarySchema,
    BehaviorName: BehaviorNameSchema,
    DataCollectionPercentage: DataCollectionPercentageSchema,
    GetBehaviorModelTrainingSummariesResponse: GetBehaviorModelTrainingSummariesResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ModelStatus: ModelStatusSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityProfileName: SecurityProfileNameSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .get('/behavior-model-training/summaries', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BehaviorModelTrainingModel.GetBehaviorModelTrainingSummariesQuery,
    headers: BehaviorModelTrainingModel.GetBehaviorModelTrainingSummariesHeaders,
    response: {
      200: 'GetBehaviorModelTrainingSummariesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p> Returns a Device Defender\'s ML Detect Security Profile training model\'s status. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBehaviorModelTrainingSummaries</a> action.</p>',
      operationId: 'GetBehaviorModelTrainingSummaries',
    },
  })
