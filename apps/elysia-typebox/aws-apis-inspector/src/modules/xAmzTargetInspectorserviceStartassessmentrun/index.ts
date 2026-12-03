import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AgentsAlreadyRunningAssessmentExceptionSchema,
  ArnSchema,
  AssessmentRunNameSchema,
  InternalExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  StartAssessmentRunRequestSchema,
  StartAssessmentRunResponseSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceStartassessmentrunModel } from './model'

export const xAmzTargetInspectorserviceStartassessmentrun = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AgentsAlreadyRunningAssessmentException: AgentsAlreadyRunningAssessmentExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunName: AssessmentRunNameSchema,
    InternalException: InternalExceptionSchema,
    InvalidCrossAccountRoleException: InvalidCrossAccountRoleExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    StartAssessmentRunRequest: StartAssessmentRunRequestSchema,
    StartAssessmentRunResponse: StartAssessmentRunResponseSchema,
  })
  .post('/#X-Amz-Target=InspectorService.StartAssessmentRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetInspectorserviceStartassessmentrunModel.StartAssessmentRunHeaders,
    body: 'StartAssessmentRunRequest',
    response: {
      200: 'StartAssessmentRunResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
      484: 'NoSuchEntityException',
      485: 'InvalidCrossAccountRoleException',
      486: 'AgentsAlreadyRunningAssessmentException',
      487: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account.',
      operationId: 'StartAssessmentRun',
    },
  })
