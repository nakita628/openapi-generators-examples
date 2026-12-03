import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  SMBGuestPasswordSchema,
  SetSMBGuestPasswordInputSchema,
  SetSMBGuestPasswordOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630SetsmbguestpasswordModel } from './model'

export const xAmzTargetStoragegateway20130630Setsmbguestpassword = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    SMBGuestPassword: SMBGuestPasswordSchema,
    SetSMBGuestPasswordInput: SetSMBGuestPasswordInputSchema,
    SetSMBGuestPasswordOutput: SetSMBGuestPasswordOutputSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630SetsmbguestpasswordModel.SetSMBGuestPasswordHeaders,
    body: 'SetSMBGuestPasswordInput',
    response: {
      200: 'SetSMBGuestPasswordOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Sets the password for the guest user <code>smbguest</code>. The <code>smbguest</code> user is the user when the authentication method for the file share is set to <code>GuestAccess</code>. This operation only supported for S3 File Gateways',
      operationId: 'SetSMBGuestPassword',
    },
  })
