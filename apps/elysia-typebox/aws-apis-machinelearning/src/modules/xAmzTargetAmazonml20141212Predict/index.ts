import { Elysia } from 'elysia'
import {
  DetailsMapSchema,
  DetailsValueSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  LabelSchema,
  LimitExceededExceptionSchema,
  PredictInputSchema,
  PredictOutputSchema,
  PredictionSchema,
  PredictorNotMountedExceptionSchema,
  RecordSchema,
  ResourceNotFoundExceptionSchema,
  ScoreValueSchema,
  ScoreValuePerLabelMapSchema,
  VariableValueSchema,
  VipURLSchema,
  FloatLabelSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212PredictModel } from './model'

export const xAmzTargetAmazonml20141212Predict = new Elysia()
  .model({
    DetailsMap: DetailsMapSchema,
    DetailsValue: DetailsValueSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Label: LabelSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PredictInput: PredictInputSchema,
    PredictOutput: PredictOutputSchema,
    Prediction: PredictionSchema,
    PredictorNotMountedException: PredictorNotMountedExceptionSchema,
    Record: RecordSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ScoreValue: ScoreValueSchema,
    ScoreValuePerLabelMap: ScoreValuePerLabelMapSchema,
    VariableValue: VariableValueSchema,
    VipURL: VipURLSchema,
    FloatLabel: FloatLabelSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.Predict', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212PredictModel.PredictHeaders,
    body: 'PredictInput',
    response: {
      200: 'PredictOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'LimitExceededException',
      483: 'InternalServerException',
      484: 'PredictorNotMountedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Generates a prediction for the observation using the specified <code>ML Model</code>.</p> <p> <b>Note:</b> Not all response parameters will be populated. Whether a response parameter is populated depends on the type of model requested.</p>',
      operationId: 'Predict',
    },
  })
