import { Elysia } from 'elysia'
import {
  AccountSettingsSchema,
  BadRequestExceptionSchema,
  ForbiddenExceptionSchema,
  GroupLifecycleEventsDesiredStatusSchema,
  GroupLifecycleEventsStatusSchema,
  GroupLifecycleEventsStatusMessageSchema,
  InternalServerErrorExceptionSchema,
  MethodNotAllowedExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateAccountSettingsOutputSchema,
} from '../../components/schemas'
import { UpdateAccountSettingsModel } from './model'

export const updateAccountSettings = new Elysia()
  .model({
    AccountSettings: AccountSettingsSchema,
    BadRequestException: BadRequestExceptionSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GroupLifecycleEventsDesiredStatus: GroupLifecycleEventsDesiredStatusSchema,
    GroupLifecycleEventsStatus: GroupLifecycleEventsStatusSchema,
    GroupLifecycleEventsStatusMessage: GroupLifecycleEventsStatusMessageSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    MethodNotAllowedException: MethodNotAllowedExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateAccountSettingsOutput: UpdateAccountSettingsOutputSchema,
  })
  .post('/update-account-settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateAccountSettingsModel.UpdateAccountSettingsHeaders,
    body: UpdateAccountSettingsModel.UpdateAccountSettingsBody,
    response: {
      200: 'UpdateAccountSettingsOutput',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'MethodNotAllowedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        '<p>Turns on or turns off optional features in Resource Groups.</p> <p>The preceding example shows that the request to turn on group lifecycle events is <code>IN_PROGRESS</code>. You can call the <a>GetAccountSettings</a> operation to check for completion by looking for <code>GroupLifecycleEventsStatus</code> to change to <code>ACTIVE</code>.</p>',
      operationId: 'UpdateAccountSettings',
    },
  })
