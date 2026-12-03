import { Elysia } from 'elysia'
import {
  AWSAccountNumberSchema,
  AccountSettingsSchema,
  ArgumentExceptionSchema,
  DoubleSchema,
  GetAccountSettingsRequestSchema,
  GetAccountSettingsResultSchema,
  IntegerSchema,
  JobTimeoutMinutesSchema,
  LimitExceededExceptionSchema,
  MaxSlotMapSchema,
  NotFoundExceptionSchema,
  PurchasedDevicesMapSchema,
  ServiceAccountExceptionSchema,
  SkipAppResignSchema,
  TrialMinutesSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623GetaccountsettingsModel } from './model'

export const xAmzTargetDevicefarm20150623Getaccountsettings = new Elysia()
  .model({
    AWSAccountNumber: AWSAccountNumberSchema,
    AccountSettings: AccountSettingsSchema,
    ArgumentException: ArgumentExceptionSchema,
    Double: DoubleSchema,
    GetAccountSettingsRequest: GetAccountSettingsRequestSchema,
    GetAccountSettingsResult: GetAccountSettingsResultSchema,
    Integer: IntegerSchema,
    JobTimeoutMinutes: JobTimeoutMinutesSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MaxSlotMap: MaxSlotMapSchema,
    NotFoundException: NotFoundExceptionSchema,
    PurchasedDevicesMap: PurchasedDevicesMapSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
    SkipAppResign: SkipAppResignSchema,
    TrialMinutes: TrialMinutesSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.GetAccountSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623GetaccountsettingsModel.GetAccountSettingsHeaders,
    body: 'GetAccountSettingsRequest',
    response: {
      200: 'GetAccountSettingsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'LimitExceededException',
      483: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns the number of unmetered iOS or unmetered Android devices that have been purchased by the account.',
      operationId: 'GetAccountSettings',
    },
  })
