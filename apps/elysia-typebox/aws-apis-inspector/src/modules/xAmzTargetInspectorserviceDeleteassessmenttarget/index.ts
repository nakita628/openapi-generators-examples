import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentTargetRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDeleteassessmenttargetModel } from './model'

export const xAmzTargetInspectorserviceDeleteassessmenttarget = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunInProgressException: AssessmentRunInProgressExceptionSchema,
    DeleteAssessmentTargetRequest: DeleteAssessmentTargetRequestSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DeleteAssessmentTarget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceDeleteassessmenttargetModel.DeleteAssessmentTargetHeaders,
    body: 'DeleteAssessmentTargetRequest',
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
      description:
        'Deletes the assessment target that is specified by the ARN of the assessment target.',
      operationId: 'DeleteAssessmentTarget',
    },
  })
