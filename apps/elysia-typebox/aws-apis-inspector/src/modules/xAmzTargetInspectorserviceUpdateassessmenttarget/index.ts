import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentTargetNameSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UpdateAssessmentTargetRequestSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceUpdateassessmenttargetModel } from './model'

export const xAmzTargetInspectorserviceUpdateassessmenttarget = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentTargetName: AssessmentTargetNameSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UpdateAssessmentTargetRequest: UpdateAssessmentTargetRequestSchema,
  })
  .post('/#X-Amz-Target=InspectorService.UpdateAssessmentTarget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceUpdateassessmenttargetModel.UpdateAssessmentTargetHeaders,
    body: 'UpdateAssessmentTargetRequest',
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
      description:
        '<p>Updates the assessment target that is specified by the ARN of the assessment target.</p> <p>If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.</p>',
      operationId: 'UpdateAssessmentTarget',
    },
  })
