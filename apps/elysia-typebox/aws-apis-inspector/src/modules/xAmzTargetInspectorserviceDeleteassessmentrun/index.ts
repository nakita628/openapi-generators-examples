import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentRunRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDeleteassessmentrunModel } from './model'

export const xAmzTargetInspectorserviceDeleteassessmentrun = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunInProgressException: AssessmentRunInProgressExceptionSchema,
    DeleteAssessmentRunRequest: DeleteAssessmentRunRequestSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DeleteAssessmentRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceDeleteassessmentrunModel.DeleteAssessmentRunHeaders,
    body: 'DeleteAssessmentRunRequest',
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AssessmentRunInProgressException',
      483: 'AccessDeniedException',
      484: 'NoSuchEntityException',
      485: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description: 'Deletes the assessment run that is specified by the ARN of the assessment run.',
      operationId: 'DeleteAssessmentRun',
    },
  })
