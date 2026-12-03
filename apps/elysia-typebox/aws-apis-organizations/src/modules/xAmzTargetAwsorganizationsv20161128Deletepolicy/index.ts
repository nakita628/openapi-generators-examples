import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeletePolicyRequestSchema,
  InvalidInputExceptionSchema,
  PolicyIdSchema,
  PolicyInUseExceptionSchema,
  PolicyNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DeletepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Deletepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeletePolicyRequest: DeletePolicyRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    PolicyId: PolicyIdSchema,
    PolicyInUseException: PolicyInUseExceptionSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128DeletepolicyModel.DeletePolicyHeaders,
    body: 'DeletePolicyRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ConcurrentModificationException',
      483: 'InvalidInputException',
      484: 'PolicyInUseException',
      485: 'PolicyNotFoundException',
      486: 'ServiceException',
      487: 'TooManyRequestsException',
      488: 'UnsupportedAPIEndpointException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified policy from your organization. Before you perform this operation, you must first detach the policy from all organizational units (OUs), roots, and accounts.</p> <p>This operation can be called only from the organization's management account.</p>",
      operationId: 'DeletePolicy',
    },
  })
