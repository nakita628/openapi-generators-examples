import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DeleteAccountSettingRequestSchema,
  DeleteAccountSettingResponseSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  SettingSchema,
  SettingNameSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113DeleteaccountsettingModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Deleteaccountsetting = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DeleteAccountSettingRequest: DeleteAccountSettingRequestSchema,
    DeleteAccountSettingResponse: DeleteAccountSettingResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ServerException: ServerExceptionSchema,
    Setting: SettingSchema,
    SettingName: SettingNameSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAccountSetting',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113DeleteaccountsettingModel.DeleteAccountSettingHeaders,
      body: 'DeleteAccountSettingRequest',
      response: {
        200: 'DeleteAccountSettingResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Disables an account setting for a specified user, role, or the root user for an account.',
        operationId: 'DeleteAccountSetting',
      },
    },
  )
