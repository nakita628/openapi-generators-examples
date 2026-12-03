import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DoubleParameterValueSchema,
  ExperimentEntityNameSchema,
  ListTrialComponentKey256Schema,
  MediaTypeSchema,
  ResourceNotFoundSchema,
  StringParameterValueSchema,
  TimestampSchema,
  TrialComponentArnSchema,
  TrialComponentArtifactSchema,
  TrialComponentArtifactValueSchema,
  TrialComponentArtifactsSchema,
  TrialComponentKey256Schema,
  TrialComponentParameterValueSchema,
  TrialComponentParametersSchema,
  TrialComponentPrimaryStatusSchema,
  TrialComponentStatusSchema,
  TrialComponentStatusMessageSchema,
  UpdateTrialComponentRequestSchema,
  UpdateTrialComponentResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatetrialcomponentModel } from './model'

export const xAmzTargetSagemakerUpdatetrialcomponent = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DoubleParameterValue: DoubleParameterValueSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ListTrialComponentKey256: ListTrialComponentKey256Schema,
    MediaType: MediaTypeSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StringParameterValue: StringParameterValueSchema,
    Timestamp: TimestampSchema,
    TrialComponentArn: TrialComponentArnSchema,
    TrialComponentArtifact: TrialComponentArtifactSchema,
    TrialComponentArtifactValue: TrialComponentArtifactValueSchema,
    TrialComponentArtifacts: TrialComponentArtifactsSchema,
    TrialComponentKey256: TrialComponentKey256Schema,
    TrialComponentParameterValue: TrialComponentParameterValueSchema,
    TrialComponentParameters: TrialComponentParametersSchema,
    TrialComponentPrimaryStatus: TrialComponentPrimaryStatusSchema,
    TrialComponentStatus: TrialComponentStatusSchema,
    TrialComponentStatusMessage: TrialComponentStatusMessageSchema,
    UpdateTrialComponentRequest: UpdateTrialComponentRequestSchema,
    UpdateTrialComponentResponse: UpdateTrialComponentResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateTrialComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatetrialcomponentModel.UpdateTrialComponentHeaders,
    body: 'UpdateTrialComponentRequest',
    response: {
      200: 'UpdateTrialComponentResponse',
      480: 'ConflictException',
      481: 'ResourceNotFound',
    },
    detail: {
      tags: [],
      description: 'Updates one or more properties of a trial component.',
      operationId: 'UpdateTrialComponent',
    },
  })
