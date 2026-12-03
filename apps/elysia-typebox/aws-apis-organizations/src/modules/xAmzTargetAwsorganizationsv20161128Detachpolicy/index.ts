import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  DetachPolicyRequestSchema,
  InvalidInputExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  PolicyIdSchema,
  PolicyNotAttachedExceptionSchema,
  PolicyNotFoundExceptionSchema,
  PolicyTargetIdSchema,
  ServiceExceptionSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DetachpolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Detachpolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DetachPolicyRequest: DetachPolicyRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PolicyChangesInProgressException: PolicyChangesInProgressExceptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyNotAttachedException: PolicyNotAttachedExceptionSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
    PolicyTargetId: PolicyTargetIdSchema,
    ServiceException: ServiceExceptionSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128DetachpolicyModel.DetachPolicyHeaders,
    body: 'DetachPolicyRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ConcurrentModificationException',
      483: 'ConstraintViolationException',
      484: 'InvalidInputException',
      485: 'PolicyNotAttachedException',
      486: 'PolicyNotFoundException',
      487: 'ServiceException',
      488: 'TargetNotFoundException',
      489: 'TooManyRequestsException',
      490: 'UnsupportedAPIEndpointException',
      491: 'PolicyChangesInProgressException',
    },
    detail: {
      tags: [],
      description:
        '<p>Detaches a policy from a target root, organizational unit (OU), or account.</p> <important> <p>If the policy being detached is a service control policy (SCP), the changes to permissions for Identity and Access Management (IAM) users and roles in affected accounts are immediate.</p> </important> <p>Every root, OU, and account must have at least one SCP attached. If you want to replace the default <code>FullAWSAccess</code> policy with an SCP that limits the permissions that can be delegated, you must attach the replacement SCP before you can remove the default SCP. This is the authorization strategy of an "<a href="https://docs.aws.amazon.com/organizations/latest/userguide/SCP_strategies.html#orgs_policies_allowlist">allow list</a>". If you instead attach a second SCP and leave the <code>FullAWSAccess</code> SCP still attached, and specify <code>"Effect": "Deny"</code> in the second SCP to override the <code>"Effect": "Allow"</code> in the <code>FullAWSAccess</code> policy (or any other attached SCP), you\'re using the authorization strategy of a "<a href="https://docs.aws.amazon.com/organizations/latest/userguide/SCP_strategies.html#orgs_policies_denylist">deny list</a>".</p> <p>This operation can be called only from the organization\'s management account.</p>',
      operationId: 'DetachPolicy',
    },
  })
