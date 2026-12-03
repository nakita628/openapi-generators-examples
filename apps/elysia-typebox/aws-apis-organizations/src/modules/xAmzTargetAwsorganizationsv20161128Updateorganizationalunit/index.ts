import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DuplicateOrganizationalUnitExceptionSchema,
  InvalidInputExceptionSchema,
  OrganizationalUnitSchema,
  OrganizationalUnitArnSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitNameSchema,
  OrganizationalUnitNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateOrganizationalUnitRequestSchema,
  UpdateOrganizationalUnitResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128UpdateorganizationalunitModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Updateorganizationalunit = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DuplicateOrganizationalUnitException: DuplicateOrganizationalUnitExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OrganizationalUnit: OrganizationalUnitSchema,
    OrganizationalUnitArn: OrganizationalUnitArnSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitName: OrganizationalUnitNameSchema,
    OrganizationalUnitNotFoundException: OrganizationalUnitNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateOrganizationalUnitRequest: UpdateOrganizationalUnitRequestSchema,
    UpdateOrganizationalUnitResponse: UpdateOrganizationalUnitResponseSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128UpdateorganizationalunitModel.UpdateOrganizationalUnitHeaders,
      body: 'UpdateOrganizationalUnitRequest',
      response: {
        200: 'UpdateOrganizationalUnitResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConcurrentModificationException',
        483: 'DuplicateOrganizationalUnitException',
        484: 'InvalidInputException',
        485: 'OrganizationalUnitNotFoundException',
        486: 'ServiceException',
        487: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Renames the specified organizational unit (OU). The ID and ARN don't change. The child OUs and accounts remain in place, and any attached policies of the OU remain attached.</p> <p>This operation can be called only from the organization's management account.</p>",
        operationId: 'UpdateOrganizationalUnit',
      },
    },
  )
