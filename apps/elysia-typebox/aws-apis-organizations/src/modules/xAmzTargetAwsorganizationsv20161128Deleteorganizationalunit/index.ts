import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteOrganizationalUnitRequestSchema,
  InvalidInputExceptionSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitNotEmptyExceptionSchema,
  OrganizationalUnitNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DeleteorganizationalunitModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Deleteorganizationalunit = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteOrganizationalUnitRequest: DeleteOrganizationalUnitRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitNotEmptyException: OrganizationalUnitNotEmptyExceptionSchema,
    OrganizationalUnitNotFoundException: OrganizationalUnitNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128DeleteorganizationalunitModel.DeleteOrganizationalUnitHeaders,
      body: 'DeleteOrganizationalUnitRequest',
      response: {
        200: t.Void(),
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConcurrentModificationException',
        483: 'InvalidInputException',
        484: 'OrganizationalUnitNotEmptyException',
        485: 'OrganizationalUnitNotFoundException',
        486: 'ServiceException',
        487: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes an organizational unit (OU) from a root or another OU. You must first remove all accounts and child OUs from the OU that you want to delete.</p> <p>This operation can be called only from the organization's management account.</p>",
        operationId: 'DeleteOrganizationalUnit',
      },
    },
  )
