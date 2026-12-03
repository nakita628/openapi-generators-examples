import { Elysia } from 'elysia'
import {
  ActiveDirectoryStatusSchema,
  Boolean2Schema,
  DescribeSMBSettingsInputSchema,
  DescribeSMBSettingsOutputSchema,
  DomainNameSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  SMBLocalGroupsSchema,
  SMBSecurityStrategySchema,
  UserListSchema,
  UserListUserSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DescribesmbsettingsModel } from './model'

export const xAmzTargetStoragegateway20130630Describesmbsettings = new Elysia()
  .model({
    ActiveDirectoryStatus: ActiveDirectoryStatusSchema,
    Boolean2: Boolean2Schema,
    DescribeSMBSettingsInput: DescribeSMBSettingsInputSchema,
    DescribeSMBSettingsOutput: DescribeSMBSettingsOutputSchema,
    DomainName: DomainNameSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    SMBLocalGroups: SMBLocalGroupsSchema,
    SMBSecurityStrategy: SMBSecurityStrategySchema,
    UserList: UserListSchema,
    UserListUser: UserListUserSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DescribesmbsettingsModel.DescribeSMBSettingsHeaders,
    body: 'DescribeSMBSettingsInput',
    response: {
      200: 'DescribeSMBSettingsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Gets a description of a Server Message Block (SMB) file share settings from a file gateway. This operation is only supported for file gateways.',
      operationId: 'DescribeSMBSettings',
    },
  })
