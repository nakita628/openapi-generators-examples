import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ClientExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  ListAccountSettingsRequestSchema,
  ListAccountSettingsResponseSchema,
  ServerExceptionSchema,
  SettingSchema,
  SettingNameSchema,
  SettingsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Listaccountsettings = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ClientException: ClientExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListAccountSettingsRequest: ListAccountSettingsRequestSchema,
    ListAccountSettingsResponse: ListAccountSettingsResponseSchema,
    ServerException: ServerExceptionSchema,
    Setting: SettingSchema,
    SettingName: SettingNameSchema,
    Settings: SettingsSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListAccountSettings',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel.ListAccountSettingsQuery,
      headers:
        XAmzTargetAmazonec2containerservicev20141113ListaccountsettingsModel.ListAccountSettingsHeaders,
      body: 'ListAccountSettingsRequest',
      response: {
        200: 'ListAccountSettingsResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description: 'Lists the account settings for a specified principal.',
        operationId: 'ListAccountSettings',
      },
    },
  )
