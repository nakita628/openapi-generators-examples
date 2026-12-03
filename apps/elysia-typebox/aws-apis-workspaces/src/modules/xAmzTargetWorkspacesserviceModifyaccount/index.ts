import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DedicatedTenancyManagementCidrRangeSchema,
  DedicatedTenancySupportEnumSchema,
  InvalidParameterValuesExceptionSchema,
  InvalidResourceStateExceptionSchema,
  ModifyAccountRequestSchema,
  ModifyAccountResultSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifyaccountModel } from './model'

export const xAmzTargetWorkspacesserviceModifyaccount = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DedicatedTenancyManagementCidrRange: DedicatedTenancyManagementCidrRangeSchema,
    DedicatedTenancySupportEnum: DedicatedTenancySupportEnumSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    InvalidResourceStateException: InvalidResourceStateExceptionSchema,
    ModifyAccountRequest: ModifyAccountRequestSchema,
    ModifyAccountResult: ModifyAccountResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ModifyAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceModifyaccountModel.ModifyAccountHeaders,
    body: 'ModifyAccountRequest',
    response: {
      200: 'ModifyAccountResult',
      480: 'InvalidParameterValuesException',
      481: 'AccessDeniedException',
      482: 'InvalidResourceStateException',
      483: 'ResourceUnavailableException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Modifies the configuration of Bring Your Own License (BYOL) for the specified account.',
      operationId: 'ModifyAccount',
    },
  })
