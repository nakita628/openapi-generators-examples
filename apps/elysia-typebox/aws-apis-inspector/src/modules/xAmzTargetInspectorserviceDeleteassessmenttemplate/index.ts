import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentTemplateRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDeleteassessmenttemplateModel } from './model'

export const xAmzTargetInspectorserviceDeleteassessmenttemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunInProgressException: AssessmentRunInProgressExceptionSchema,
    DeleteAssessmentTemplateRequest: DeleteAssessmentTemplateRequestSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceDeleteassessmenttemplateModel.DeleteAssessmentTemplateHeaders,
    body: 'DeleteAssessmentTemplateRequest',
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
        'Deletes the assessment template that is specified by the ARN of the assessment template.',
      operationId: 'DeleteAssessmentTemplate',
    },
  })
