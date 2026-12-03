import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  ResourcePolicyNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DeleteresourcepolicyModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Deleteresourcepolicy = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    ResourcePolicyNotFoundException: ResourcePolicyNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsorganizationsv20161128DeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ServiceException',
      482: 'UnsupportedAPIEndpointException',
      483: 'TooManyRequestsException',
      484: 'ConcurrentModificationException',
      485: 'ConstraintViolationException',
      486: 'AWSOrganizationsNotInUseException',
      487: 'ResourcePolicyNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes the resource policy from your organization.</p> <p>You can only call this operation from the organization's management account.</p>",
      operationId: 'DeleteResourcePolicy',
    },
  })
