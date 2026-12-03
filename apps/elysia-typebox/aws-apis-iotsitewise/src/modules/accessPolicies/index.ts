import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessPolicySummariesSchema,
  AccessPolicySummarySchema,
  CreateAccessPolicyResponseSchema,
  DeleteAccessPolicyResponseSchema,
  DescribeAccessPolicyResponseSchema,
  GroupIdentitySchema,
  IAMRoleIdentitySchema,
  IAMUserIdentitySchema,
  IDSchema,
  IdentitySchema,
  IdentityIdSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListAccessPoliciesResponseSchema,
  NextTokenSchema,
  PermissionSchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  ResourceSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateAccessPolicyResponseSchema,
  UserIdentitySchema,
} from '../../components/schemas'
import { AccessPoliciesModel } from './model'

export const accessPolicies = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessPolicySummaries: AccessPolicySummariesSchema,
    AccessPolicySummary: AccessPolicySummarySchema,
    CreateAccessPolicyResponse: CreateAccessPolicyResponseSchema,
    DeleteAccessPolicyResponse: DeleteAccessPolicyResponseSchema,
    DescribeAccessPolicyResponse: DescribeAccessPolicyResponseSchema,
    GroupIdentity: GroupIdentitySchema,
    IAMRoleIdentity: IAMRoleIdentitySchema,
    IAMUserIdentity: IAMUserIdentitySchema,
    ID: IDSchema,
    Identity: IdentitySchema,
    IdentityId: IdentityIdSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListAccessPoliciesResponse: ListAccessPoliciesResponseSchema,
    NextToken: NextTokenSchema,
    Permission: PermissionSchema,
    PortalResource: PortalResourceSchema,
    ProjectResource: ProjectResourceSchema,
    Resource: ResourceSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateAccessPolicyResponse: UpdateAccessPolicyResponseSchema,
    UserIdentity: UserIdentitySchema,
  })
  .get('/access-policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccessPoliciesModel.ListAccessPoliciesQuery,
    headers: AccessPoliciesModel.ListAccessPoliciesHeaders,
    response: {
      200: 'ListAccessPoliciesResponse',
      480: 'InvalidRequestException',
      481: 'InternalFailureException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project).',
      operationId: 'ListAccessPolicies',
    },
  })
  .post('/access-policies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccessPoliciesModel.CreateAccessPolicyHeaders,
    body: AccessPoliciesModel.CreateAccessPolicyBody,
    response: {
      201: 'CreateAccessPolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
      484: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates an access policy that grants the specified identity (IAM Identity Center user, IAM Identity Center group, or IAM user) access to the specified IoT SiteWise Monitor portal or project resource.',
      operationId: 'CreateAccessPolicy',
    },
  })
  .get('/access-policies/:accessPolicyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccessPoliciesModel.DescribeAccessPolicyParams,
    headers: AccessPoliciesModel.DescribeAccessPolicyHeaders,
    response: {
      200: 'DescribeAccessPolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project.",
      operationId: 'DescribeAccessPolicy',
    },
  })
  .put('/access-policies/:accessPolicyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccessPoliciesModel.UpdateAccessPolicyParams,
    headers: AccessPoliciesModel.UpdateAccessPolicyHeaders,
    body: AccessPoliciesModel.UpdateAccessPolicyBody,
    response: {
      200: 'UpdateAccessPolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        "Updates an existing access policy that specifies an identity's access to an IoT SiteWise Monitor portal or project resource.",
      operationId: 'UpdateAccessPolicy',
    },
  })
  .delete('/access-policies/:accessPolicyId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AccessPoliciesModel.DeleteAccessPolicyParams,
    query: AccessPoliciesModel.DeleteAccessPolicyQuery,
    headers: AccessPoliciesModel.DeleteAccessPolicyHeaders,
    response: {
      204: 'DeleteAccessPolicyResponse',
      480: 'InvalidRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalFailureException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource.',
      operationId: 'DeleteAccessPolicy',
    },
  })
