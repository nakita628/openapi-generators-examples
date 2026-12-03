import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  LocalConsolePasswordSchema,
  SetLocalConsolePasswordInputSchema,
  SetLocalConsolePasswordOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630SetlocalconsolepasswordModel } from './model'

export const xAmzTargetStoragegateway20130630Setlocalconsolepassword = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    LocalConsolePassword: LocalConsolePasswordSchema,
    SetLocalConsolePasswordInput: SetLocalConsolePasswordInputSchema,
    SetLocalConsolePasswordOutput: SetLocalConsolePasswordOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630SetlocalconsolepasswordModel.SetLocalConsolePasswordHeaders,
      body: 'SetLocalConsolePasswordInput',
      response: {
        200: 'SetLocalConsolePasswordOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "Sets the password for your VM local console. When you log in to the local console for the first time, you log in to the VM with the default credentials. We recommend that you set a new password. You don't need to know the default password to set a new password.",
        operationId: 'SetLocalConsolePassword',
      },
    },
  )
