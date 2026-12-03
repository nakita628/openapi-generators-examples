import { Elysia, t } from 'elysia'
import {
  CreatePolicyResponseSchema,
  CreatePolicyVersionResponseSchema,
  DateTypeSchema,
  DeleteConflictExceptionSchema,
  GenerationIdSchema,
  GetPolicyResponseSchema,
  GetPolicyVersionResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  IsDefaultVersionSchema,
  ListPoliciesResponseSchema,
  ListPolicyVersionsResponseSchema,
  MalformedPolicyExceptionSchema,
  MarkerSchema,
  PoliciesSchema,
  PolicySchema,
  PolicyArnSchema,
  PolicyDocumentSchema,
  PolicyNameSchema,
  PolicyVersionSchema,
  PolicyVersionIdSchema,
  PolicyVersionsSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  UnauthorizedExceptionSchema,
  VersionsLimitExceededExceptionSchema,
} from '../../components/schemas'
import { PoliciesModel } from './model'

export const policies = new Elysia()
  .model({
    CreatePolicyResponse: CreatePolicyResponseSchema,
    CreatePolicyVersionResponse: CreatePolicyVersionResponseSchema,
    DateType: DateTypeSchema,
    DeleteConflictException: DeleteConflictExceptionSchema,
    GenerationId: GenerationIdSchema,
    GetPolicyResponse: GetPolicyResponseSchema,
    GetPolicyVersionResponse: GetPolicyVersionResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IsDefaultVersion: IsDefaultVersionSchema,
    ListPoliciesResponse: ListPoliciesResponseSchema,
    ListPolicyVersionsResponse: ListPolicyVersionsResponseSchema,
    MalformedPolicyException: MalformedPolicyExceptionSchema,
    Marker: MarkerSchema,
    Policies: PoliciesSchema,
    Policy: PolicySchema,
    PolicyArn: PolicyArnSchema,
    PolicyDocument: PolicyDocumentSchema,
    PolicyName: PolicyNameSchema,
    PolicyVersion: PolicyVersionSchema,
    PolicyVersionId: PolicyVersionIdSchema,
    PolicyVersions: PolicyVersionsSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    VersionsLimitExceededException: VersionsLimitExceededExceptionSchema,
  })
  .get('/policies/:policyName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.GetPolicyParams,
    headers: PoliciesModel.GetPolicyHeaders,
    response: {
      200: 'GetPolicyResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the specified policy with the policy document of the default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPolicy</a> action.</p>',
      operationId: 'GetPolicy',
    },
  })
  .post('/policies/:policyName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.CreatePolicyParams,
    headers: PoliciesModel.CreatePolicyHeaders,
    body: PoliciesModel.CreatePolicyBody,
    response: {
      200: 'CreatePolicyResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'MalformedPolicyException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an IoT policy.</p> <p>The created policy is the default version for the policy. This operation creates a policy version with a version identifier of <b>1</b> and sets <b>1</b> as the policy\'s default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreatePolicy</a> action.</p>',
      operationId: 'CreatePolicy',
    },
  })
  .delete('/policies/:policyName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.DeletePolicyParams,
    headers: PoliciesModel.DeletePolicyHeaders,
    response: {
      200: t.Void(),
      480: 'DeleteConflictException',
      481: 'ResourceNotFoundException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified policy.</p> <p>A policy cannot be deleted if it has non-default versions or it is attached to any certificate.</p> <p>To delete a policy, use the <a>DeletePolicyVersion</a> action to delete all non-default versions of the policy; use the <a>DetachPolicy</a> action to detach the policy from any certificate; and then use the DeletePolicy action to delete the policy.</p> <p>When a policy is deleted using DeletePolicy, its default version is deleted with it.</p> <note> <p>Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it\'s ready to be deleted.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeletePolicy</a> action.</p>',
      operationId: 'DeletePolicy',
    },
  })
  .get('/policies/:policyName/version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.ListPolicyVersionsParams,
    headers: PoliciesModel.ListPolicyVersionsHeaders,
    response: {
      200: 'ListPolicyVersionsResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the versions of the specified policy and identifies the default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicyVersions</a> action.</p>',
      operationId: 'ListPolicyVersions',
    },
  })
  .post('/policies/:policyName/version', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.CreatePolicyVersionParams,
    query: PoliciesModel.CreatePolicyVersionQuery,
    headers: PoliciesModel.CreatePolicyVersionHeaders,
    body: PoliciesModel.CreatePolicyVersionBody,
    response: {
      200: 'CreatePolicyVersionResponse',
      480: 'ResourceNotFoundException',
      481: 'MalformedPolicyException',
      482: 'VersionsLimitExceededException',
      483: 'InvalidRequestException',
      484: 'ThrottlingException',
      485: 'UnauthorizedException',
      486: 'ServiceUnavailableException',
      487: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new version of the specified IoT policy. To update a policy, create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must use <a>DeletePolicyVersion</a> to delete an existing version before you create a new one.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the operative version (that is, the version that is in effect for the certificates to which the policy is attached).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreatePolicyVersion</a> action.</p>',
      operationId: 'CreatePolicyVersion',
    },
  })
  .get('/policies/:policyName/version/:policyVersionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.GetPolicyVersionParams,
    headers: PoliciesModel.GetPolicyVersionHeaders,
    response: {
      200: 'GetPolicyVersionResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the specified policy version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPolicyVersion</a> action.</p>',
      operationId: 'GetPolicyVersion',
    },
  })
  .delete('/policies/:policyName/version/:policyVersionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.DeletePolicyVersionParams,
    headers: PoliciesModel.DeletePolicyVersionHeaders,
    response: {
      200: t.Void(),
      480: 'DeleteConflictException',
      481: 'ResourceNotFoundException',
      482: 'InvalidRequestException',
      483: 'ThrottlingException',
      484: 'UnauthorizedException',
      485: 'ServiceUnavailableException',
      486: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified version of the specified policy. You cannot delete the default version of a policy using this action. To delete the default version of a policy, use <a>DeletePolicy</a>. To find out which version of a policy is marked as the default version, use ListPolicyVersions.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeletePolicyVersion</a> action.</p>',
      operationId: 'DeletePolicyVersion',
    },
  })
  .patch('/policies/:policyName/version/:policyVersionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PoliciesModel.SetDefaultPolicyVersionParams,
    headers: PoliciesModel.SetDefaultPolicyVersionHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidRequestException',
      482: 'ThrottlingException',
      483: 'UnauthorizedException',
      484: 'ServiceUnavailableException',
      485: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version. This action affects all certificates to which the policy is attached. To list the principals the policy is attached to, use the <a>ListPrincipalPolicies</a> action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetDefaultPolicyVersion</a> action.</p>',
      operationId: 'SetDefaultPolicyVersion',
    },
  })
  .get('/policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PoliciesModel.ListPoliciesQuery,
    headers: PoliciesModel.ListPoliciesHeaders,
    response: {
      200: 'ListPoliciesResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'UnauthorizedException',
      483: 'ServiceUnavailableException',
      484: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists your policies.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicies</a> action.</p>',
      operationId: 'ListPolicies',
    },
  })
