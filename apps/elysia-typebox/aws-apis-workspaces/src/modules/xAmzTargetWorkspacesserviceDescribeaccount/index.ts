import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DedicatedTenancyManagementCidrRangeSchema,
  DedicatedTenancySupportResultEnumSchema,
  DescribeAccountRequestSchema,
  DescribeAccountResultSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDescribeaccountModel } from './model'

export const xAmzTargetWorkspacesserviceDescribeaccount = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DedicatedTenancyManagementCidrRange: DedicatedTenancyManagementCidrRangeSchema,
    DedicatedTenancySupportResultEnum: DedicatedTenancySupportResultEnumSchema,
    DescribeAccountRequest: DescribeAccountRequestSchema,
    DescribeAccountResult: DescribeAccountResultSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DescribeAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDescribeaccountModel.DescribeAccountHeaders,
    body: 'DescribeAccountRequest',
    response: { 200: 'DescribeAccountResult', 480: 'AccessDeniedException' },
    detail: {
      tags: [],
      description:
        'Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.',
      operationId: 'DescribeAccount',
    },
  })
