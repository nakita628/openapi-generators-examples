import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DedicatedTenancyCidrRangeListSchema,
  DedicatedTenancyManagementCidrRangeSchema,
  InvalidParameterValuesExceptionSchema,
  ListAvailableManagementCidrRangesRequestSchema,
  ListAvailableManagementCidrRangesResultSchema,
  ManagementCidrRangeConstraintSchema,
  ManagementCidrRangeMaxResultsSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceListavailablemanagementcidrrangesModel } from './model'

export const xAmzTargetWorkspacesserviceListavailablemanagementcidrranges = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DedicatedTenancyCidrRangeList: DedicatedTenancyCidrRangeListSchema,
    DedicatedTenancyManagementCidrRange: DedicatedTenancyManagementCidrRangeSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ListAvailableManagementCidrRangesRequest: ListAvailableManagementCidrRangesRequestSchema,
    ListAvailableManagementCidrRangesResult: ListAvailableManagementCidrRangesResultSchema,
    ManagementCidrRangeConstraint: ManagementCidrRangeConstraintSchema,
    ManagementCidrRangeMaxResults: ManagementCidrRangeMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceListavailablemanagementcidrrangesModel.ListAvailableManagementCidrRangesHeaders,
      body: 'ListAvailableManagementCidrRangesRequest',
      response: {
        200: 'ListAvailableManagementCidrRangesResult',
        480: 'InvalidParameterValuesException',
        481: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          "<p>Retrieves a list of IP address ranges, specified as IPv4 CIDR blocks, that you can use for the network management interface when you enable Bring Your Own License (BYOL). </p> <p>This operation can be run only by Amazon Web Services accounts that are enabled for BYOL. If your account isn't enabled for BYOL, you'll receive an <code>AccessDeniedException</code> error.</p> <p>The management network interface is connected to a secure Amazon WorkSpaces management network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>",
        operationId: 'ListAvailableManagementCidrRanges',
      },
    },
  )
