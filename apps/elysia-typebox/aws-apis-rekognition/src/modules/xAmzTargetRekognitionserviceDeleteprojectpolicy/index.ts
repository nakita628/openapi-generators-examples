import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteProjectPolicyRequestSchema,
  DeleteProjectPolicyResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  ProjectArnSchema,
  ProjectPolicyNameSchema,
  ProjectPolicyRevisionIdSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeleteprojectpolicyModel } from './model'

export const xAmzTargetRekognitionserviceDeleteprojectpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteProjectPolicyRequest: DeleteProjectPolicyRequestSchema,
    DeleteProjectPolicyResponse: DeleteProjectPolicyResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPolicyRevisionIdException: InvalidPolicyRevisionIdExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectPolicyName: ProjectPolicyNameSchema,
    ProjectPolicyRevisionId: ProjectPolicyRevisionIdSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteProjectPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeleteprojectpolicyModel.DeleteProjectPolicyHeaders,
    body: 'DeleteProjectPolicyRequest',
    response: {
      200: 'DeleteProjectPolicyResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerError',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ProvisionedThroughputExceededException',
      486: 'InvalidPolicyRevisionIdException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing project policy.</p> <p>To get a list of project policies attached to a project, call <a>ListProjectPolicies</a>. To attach a project policy to a project, call <a>PutProjectPolicy</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProjectPolicy</code> action.</p>',
      operationId: 'DeleteProjectPolicy',
    },
  })
