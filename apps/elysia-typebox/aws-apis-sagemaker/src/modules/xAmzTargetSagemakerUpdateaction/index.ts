import { Elysia } from 'elysia'
import {
  ActionArnSchema,
  ActionStatusSchema,
  ConflictExceptionSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  LineageEntityParametersSchema,
  ListLineageEntityParameterKeySchema,
  ResourceNotFoundSchema,
  StringParameterValueSchema,
  UpdateActionRequestSchema,
  UpdateActionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateactionModel } from './model'

export const xAmzTargetSagemakerUpdateaction = new Elysia()
  .model({
    ActionArn: ActionArnSchema,
    ActionStatus: ActionStatusSchema,
    ConflictException: ConflictExceptionSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageEntityParameters: LineageEntityParametersSchema,
    ListLineageEntityParameterKey: ListLineageEntityParameterKeySchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StringParameterValue: StringParameterValueSchema,
    UpdateActionRequest: UpdateActionRequestSchema,
    UpdateActionResponse: UpdateActionResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateactionModel.UpdateActionHeaders,
    body: 'UpdateActionRequest',
    response: { 200: 'UpdateActionResponse', 480: 'ConflictException', 481: 'ResourceNotFound' },
    detail: { tags: [], description: 'Updates an action.', operationId: 'UpdateAction' },
  })
