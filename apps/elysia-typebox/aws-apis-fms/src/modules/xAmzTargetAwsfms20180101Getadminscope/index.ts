import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AWSRegionSchema,
  AWSRegionListSchema,
  AccountIdListSchema,
  AccountScopeSchema,
  AdminScopeSchema,
  BooleanSchema,
  GetAdminScopeRequestSchema,
  GetAdminScopeResponseSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  OrganizationStatusSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitIdListSchema,
  OrganizationalUnitScopeSchema,
  PolicyTypeScopeSchema,
  RegionScopeSchema,
  ResourceNotFoundExceptionSchema,
  SecurityServiceTypeSchema,
  SecurityServiceTypeListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetadminscopeModel } from './model'

export const xAmzTargetAwsfms20180101Getadminscope = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AWSRegion: AWSRegionSchema,
    AWSRegionList: AWSRegionListSchema,
    AccountIdList: AccountIdListSchema,
    AccountScope: AccountScopeSchema,
    AdminScope: AdminScopeSchema,
    Boolean: BooleanSchema,
    GetAdminScopeRequest: GetAdminScopeRequestSchema,
    GetAdminScopeResponse: GetAdminScopeResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    OrganizationStatus: OrganizationStatusSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitIdList: OrganizationalUnitIdListSchema,
    OrganizationalUnitScope: OrganizationalUnitScopeSchema,
    PolicyTypeScope: PolicyTypeScopeSchema,
    RegionScope: RegionScopeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityServiceType: SecurityServiceTypeSchema,
    SecurityServiceTypeList: SecurityServiceTypeListSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetAdminScope', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetadminscopeModel.GetAdminScopeHeaders,
    body: 'GetAdminScopeRequest',
    response: {
      200: 'GetAdminScopeResponse',
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        "Returns information about the specified account's administrative scope. The admistrative scope defines the resources that an Firewall Manager administrator can manage.",
      operationId: 'GetAdminScope',
    },
  })
