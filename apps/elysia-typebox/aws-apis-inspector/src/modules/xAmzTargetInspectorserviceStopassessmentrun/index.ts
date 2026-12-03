import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  StopActionSchema,
  StopAssessmentRunRequestSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceStopassessmentrunModel } from './model'

export const xAmzTargetInspectorserviceStopassessmentrun = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    StopAction: StopActionSchema,
    StopAssessmentRunRequest: StopAssessmentRunRequestSchema,
  })
  .post('/#X-Amz-Target=InspectorService.StopAssessmentRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceStopassessmentrunModel.StopAssessmentRunHeaders,
    body: 'StopAssessmentRunRequest',
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Stops the assessment run that is specified by the ARN of the assessment run.',
      operationId: 'StopAssessmentRun',
    },
  })
