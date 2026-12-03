import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  SMBLocalGroupsSchema,
  UpdateSMBLocalGroupsInputSchema,
  UpdateSMBLocalGroupsOutputSchema,
  UserListSchema,
  UserListUserSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatesmblocalgroupsModel } from './model'

export const xAmzTargetStoragegateway20130630Updatesmblocalgroups = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    SMBLocalGroups: SMBLocalGroupsSchema,
    UpdateSMBLocalGroupsInput: UpdateSMBLocalGroupsInputSchema,
    UpdateSMBLocalGroupsOutput: UpdateSMBLocalGroupsOutputSchema,
    UserList: UserListSchema,
    UserListUser: UserListUserSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630UpdatesmblocalgroupsModel.UpdateSMBLocalGroupsHeaders,
    body: 'UpdateSMBLocalGroupsInput',
    response: {
      200: 'UpdateSMBLocalGroupsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Updates the list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
      operationId: 'UpdateSMBLocalGroups',
    },
  })
