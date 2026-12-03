import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccountRoleStatusSchema,
  GetAdminAccountRequestSchema,
  GetAdminAccountResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetadminaccountModel } from './model'

export const xAmzTargetAwsfms20180101Getadminaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccountRoleStatus: AccountRoleStatusSchema,
    GetAdminAccountRequest: GetAdminAccountRequestSchema,
    GetAdminAccountResponse: GetAdminAccountResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetadminaccountModel.GetAdminAccountHeaders,
    body: 'GetAdminAccountRequest',
    response: {
      200: 'GetAdminAccountResponse',
      480: 'InvalidOperationException',
      481: 'ResourceNotFoundException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'Returns the Organizations account that is associated with Firewall Manager as the Firewall Manager default administrator.',
      operationId: 'GetAdminAccount',
    },
  })
