import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AttachPolicyRequestSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  DuplicatePolicyAttachmentExceptionSchema,
  InvalidInputExceptionSchema,
  PolicyChangesInProgressExceptionSchema,
  PolicyIdSchema,
  PolicyNotFoundExceptionSchema,
  PolicyTargetIdSchema,
  PolicyTypeNotEnabledExceptionSchema,
  ServiceExceptionSchema,
  TargetNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128AttachpolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Attachpolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AttachPolicyRequest: AttachPolicyRequestSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DuplicatePolicyAttachmentException: DuplicatePolicyAttachmentExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PolicyChangesInProgressException: PolicyChangesInProgressExceptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
    PolicyTargetId: PolicyTargetIdSchema,
    PolicyTypeNotEnabledException: PolicyTypeNotEnabledExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TargetNotFoundException: TargetNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128AttachpolicyModel.AttachPolicyHeaders,
    body: 'AttachPolicyRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ConcurrentModificationException',
      483: 'ConstraintViolationException',
      484: 'DuplicatePolicyAttachmentException',
      485: 'InvalidInputException',
      486: 'PolicyNotFoundException',
      487: 'PolicyTypeNotEnabledException',
      488: 'ServiceException',
      489: 'TargetNotFoundException',
      490: 'TooManyRequestsException',
      491: 'UnsupportedAPIEndpointException',
      492: 'PolicyChangesInProgressException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a policy to a root, an organizational unit (OU), or an individual account. How the policy affects accounts depends on the type of policy. Refer to the <i>Organizations User Guide</i> for information about each policy type:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html">AISERVICES_OPT_OUT_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_backup.html">BACKUP_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scp.html">SERVICE_CONTROL_POLICY</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_tag-policies.html">TAG_POLICY</a> </p> </li> </ul> <p>This operation can be called only from the organization\'s management account.</p>',
      operationId: 'AttachPolicy',
    },
  })
