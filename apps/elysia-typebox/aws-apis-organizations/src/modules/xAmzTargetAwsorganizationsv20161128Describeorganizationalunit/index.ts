import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  DescribeOrganizationalUnitRequestSchema,
  DescribeOrganizationalUnitResponseSchema,
  InvalidInputExceptionSchema,
  OrganizationalUnitSchema,
  OrganizationalUnitArnSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitNameSchema,
  OrganizationalUnitNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribeorganizationalunitModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describeorganizationalunit = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeOrganizationalUnitRequest: DescribeOrganizationalUnitRequestSchema,
    DescribeOrganizationalUnitResponse: DescribeOrganizationalUnitResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OrganizationalUnit: OrganizationalUnitSchema,
    OrganizationalUnitArn: OrganizationalUnitArnSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitName: OrganizationalUnitNameSchema,
    OrganizationalUnitNotFoundException: OrganizationalUnitNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128DescribeorganizationalunitModel.DescribeOrganizationalUnitHeaders,
      body: 'DescribeOrganizationalUnitRequest',
      response: {
        200: 'DescribeOrganizationalUnitResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'InvalidInputException',
        483: 'OrganizationalUnitNotFoundException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Retrieves information about an organizational unit (OU).</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'DescribeOrganizationalUnit',
      },
    },
  )
