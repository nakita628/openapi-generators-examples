import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  InvalidPolicyRevisionIdExceptionSchema,
  LimitExceededExceptionSchema,
  MalformedPolicyDocumentExceptionSchema,
  ProjectArnSchema,
  ProjectPolicyDocumentSchema,
  ProjectPolicyNameSchema,
  ProjectPolicyRevisionIdSchema,
  ProvisionedThroughputExceededExceptionSchema,
  PutProjectPolicyRequestSchema,
  PutProjectPolicyResponseSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionservicePutprojectpolicyModel } from './model'

export const xAmzTargetRekognitionservicePutprojectpolicy = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidPolicyRevisionIdException: InvalidPolicyRevisionIdExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MalformedPolicyDocumentException: MalformedPolicyDocumentExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectPolicyDocument: ProjectPolicyDocumentSchema,
    ProjectPolicyName: ProjectPolicyNameSchema,
    ProjectPolicyRevisionId: ProjectPolicyRevisionIdSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    PutProjectPolicyRequest: PutProjectPolicyRequestSchema,
    PutProjectPolicyResponse: PutProjectPolicyResponseSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.PutProjectPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionservicePutprojectpolicyModel.PutProjectPolicyHeaders,
    body: 'PutProjectPolicyRequest',
    response: {
      200: 'PutProjectPolicyResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerError',
      482: 'InvalidParameterException',
      483: 'InvalidPolicyRevisionIdException',
      484: 'MalformedPolicyDocumentException',
      485: 'ResourceNotFoundException',
      486: 'ResourceAlreadyExistsException',
      487: 'ThrottlingException',
      488: 'ServiceQuotaExceededException',
      489: 'ProvisionedThroughputExceededException',
      490: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a project policy to a Amazon Rekognition Custom Labels project in a trusting AWS account. A project policy specifies that a trusted AWS account can copy a model version from a trusting AWS account to a project in the trusted AWS account. To copy a model version you use the <a>CopyProjectVersion</a> operation.</p> <p>For more information about the format of a project policy document, see Attaching a project policy (SDK) in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p> <p>The response from <code>PutProjectPolicy</code> is a revision ID for the project policy. You can attach multiple project policies to a project. You can also update an existing project policy by specifying the policy revision ID of the existing policy.</p> <p>To remove a project policy from a project, call <a>DeleteProjectPolicy</a>. To get a list of project policies attached to a project, call <a>ListProjectPolicies</a>. </p> <p>You copy a model version by calling <a>CopyProjectVersion</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:PutProjectPolicy</code> action.</p>',
      operationId: 'PutProjectPolicy',
    },
  })
