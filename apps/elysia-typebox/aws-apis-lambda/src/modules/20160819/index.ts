import { Elysia } from 'elysia'
import {
  AccountLimitSchema,
  AccountUsageSchema,
  GetAccountSettingsResponseSchema,
  IntegerSchema,
  LongSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnreservedConcurrentExecutionsSchema,
} from '../../components/schemas'
import { _20160819Model } from './model'

export const _20160819 = new Elysia()
  .model({
    AccountLimit: AccountLimitSchema,
    AccountUsage: AccountUsageSchema,
    GetAccountSettingsResponse: GetAccountSettingsResponseSchema,
    Integer: IntegerSchema,
    Long: LongSchema,
    ServiceException: ServiceExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnreservedConcurrentExecutions: UnreservedConcurrentExecutionsSchema,
  })
  .get('/2016-08-19/account-settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: _20160819Model.GetAccountSettingsHeaders,
    response: {
      200: 'GetAccountSettingsResponse',
      480: 'TooManyRequestsException',
      481: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details about your account\'s <a href="https://docs.aws.amazon.com/lambda/latest/dg/limits.html">limits</a> and usage in an Amazon Web Services Region.',
      operationId: 'GetAccountSettings',
    },
  })
