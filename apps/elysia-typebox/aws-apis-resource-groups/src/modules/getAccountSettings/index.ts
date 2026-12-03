import { Elysia } from 'elysia'
import {
  AccountSettingsSchema,
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GetAccountSettingsOutputSchema,
  GroupLifecycleEventsDesiredStatusSchema,
  GroupLifecycleEventsStatusSchema,
  GroupLifecycleEventsStatusMessageSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { GetAccountSettingsModel } from './model'

export const getAccountSettings = new Elysia()
  .model({
    AccountSettings: AccountSettingsSchema,
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetAccountSettingsOutput: GetAccountSettingsOutputSchema,
    GroupLifecycleEventsDesiredStatus: GroupLifecycleEventsDesiredStatusSchema,
    GroupLifecycleEventsStatus: GroupLifecycleEventsStatusSchema,
    GroupLifecycleEventsStatusMessage: GroupLifecycleEventsStatusMessageSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/get-account-settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GetAccountSettingsModel.GetAccountSettingsHeaders,
    response: {
      200: 'GetAccountSettingsOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'MethodNotAllowedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the current status of optional features in Resource Groups.',
      operationId: 'GetAccountSettings',
    },
  })
