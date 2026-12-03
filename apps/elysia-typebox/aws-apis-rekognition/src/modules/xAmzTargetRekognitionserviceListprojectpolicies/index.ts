import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DateTimeSchema,
  ExtendedPaginationTokenSchema,
  InternalServerErrorSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListProjectPoliciesPageSizeSchema,
  ListProjectPoliciesRequestSchema,
  ListProjectPoliciesResponseSchema,
  ProjectArnSchema,
  ProjectPoliciesSchema,
  ProjectPolicySchema,
  ProjectPolicyDocumentSchema,
  ProjectPolicyNameSchema,
  ProjectPolicyRevisionIdSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceListprojectpoliciesModel } from './model'

export const xAmzTargetRekognitionserviceListprojectpolicies = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DateTime: DateTimeSchema,
    ExtendedPaginationToken: ExtendedPaginationTokenSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListProjectPoliciesPageSize: ListProjectPoliciesPageSizeSchema,
    ListProjectPoliciesRequest: ListProjectPoliciesRequestSchema,
    ListProjectPoliciesResponse: ListProjectPoliciesResponseSchema,
    ProjectArn: ProjectArnSchema,
    ProjectPolicies: ProjectPoliciesSchema,
    ProjectPolicy: ProjectPolicySchema,
    ProjectPolicyDocument: ProjectPolicyDocumentSchema,
    ProjectPolicyName: ProjectPolicyNameSchema,
    ProjectPolicyRevisionId: ProjectPolicyRevisionIdSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.ListProjectPolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRekognitionserviceListprojectpoliciesModel.ListProjectPoliciesQuery,
    headers: XAmzTargetRekognitionserviceListprojectpoliciesModel.ListProjectPoliciesHeaders,
    body: 'ListProjectPoliciesRequest',
    response: {
      200: 'ListProjectPoliciesResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerError',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ProvisionedThroughputExceededException',
      486: 'InvalidPaginationTokenException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of the project policies attached to a project.</p> <p>To attach a project policy to a project, call <a>PutProjectPolicy</a>. To remove a project policy from a project, call <a>DeleteProjectPolicy</a>.</p> <p>This operation requires permissions to perform the <code>rekognition:ListProjectPolicies</code> action.</p>',
      operationId: 'ListProjectPolicies',
    },
  })
