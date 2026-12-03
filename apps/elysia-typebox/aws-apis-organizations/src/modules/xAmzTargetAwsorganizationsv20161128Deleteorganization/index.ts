import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidInputExceptionSchema,
  OrganizationNotEmptyExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DeleteorganizationModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Deleteorganization = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OrganizationNotEmptyException: OrganizationNotEmptyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128DeleteorganizationModel.DeleteOrganizationHeaders,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'ConcurrentModificationException',
      483: 'InvalidInputException',
      484: 'OrganizationNotEmptyException',
      485: 'ServiceException',
      486: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the organization. You can delete an organization only by using credentials from the management account. The organization must be empty of member accounts.',
      operationId: 'DeleteOrganization',
    },
  })
