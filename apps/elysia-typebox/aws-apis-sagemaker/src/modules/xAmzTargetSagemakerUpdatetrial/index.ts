import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
  TrialArnSchema,
  UpdateTrialRequestSchema,
  UpdateTrialResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatetrialModel } from './model'

export const xAmzTargetSagemakerUpdatetrial = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TrialArn: TrialArnSchema,
    UpdateTrialRequest: UpdateTrialRequestSchema,
    UpdateTrialResponse: UpdateTrialResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateTrial', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatetrialModel.UpdateTrialHeaders,
    body: 'UpdateTrialRequest',
    response: { 200: 'UpdateTrialResponse', 480: 'ConflictException', 481: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates the display name of a trial.',
      operationId: 'UpdateTrial',
    },
  })
