import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  DirectoryIdSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListLogSubscriptionsRequestSchema,
  ListLogSubscriptionsResultSchema,
  LogGroupNameSchema,
  LogSubscriptionSchema,
  LogSubscriptionsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  SubscriptionCreatedDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ListlogsubscriptionsModel } from './model'

export const xAmzTargetDirectoryservice20150416Listlogsubscriptions = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    DirectoryId: DirectoryIdSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListLogSubscriptionsRequest: ListLogSubscriptionsRequestSchema,
    ListLogSubscriptionsResult: ListLogSubscriptionsResultSchema,
    LogGroupName: LogGroupNameSchema,
    LogSubscription: LogSubscriptionSchema,
    LogSubscriptions: LogSubscriptionsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    SubscriptionCreatedDateTime: SubscriptionCreatedDateTimeSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.ListLogSubscriptions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDirectoryservice20150416ListlogsubscriptionsModel.ListLogSubscriptionsQuery,
      headers:
        XAmzTargetDirectoryservice20150416ListlogsubscriptionsModel.ListLogSubscriptionsHeaders,
      body: 'ListLogSubscriptionsRequest',
      response: {
        200: 'ListLogSubscriptionsResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidNextTokenException',
        482: 'ClientException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Lists the active log subscriptions for the Amazon Web Services account.',
        operationId: 'ListLogSubscriptions',
      },
    },
  )
