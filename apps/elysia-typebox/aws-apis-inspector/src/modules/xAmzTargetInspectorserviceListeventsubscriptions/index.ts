import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  EventSubscriptionSchema,
  EventSubscriptionListSchema,
  InspectorEventSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListEventSubscriptionsMaxResultsSchema,
  ListEventSubscriptionsRequestSchema,
  ListEventSubscriptionsResponseSchema,
  NoSuchEntityExceptionSchema,
  PaginationTokenSchema,
  SubscriptionSchema,
  SubscriptionListSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListeventsubscriptionsModel } from './model'

export const xAmzTargetInspectorserviceListeventsubscriptions = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    EventSubscription: EventSubscriptionSchema,
    EventSubscriptionList: EventSubscriptionListSchema,
    InspectorEvent: InspectorEventSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListEventSubscriptionsMaxResults: ListEventSubscriptionsMaxResultsSchema,
    ListEventSubscriptionsRequest: ListEventSubscriptionsRequestSchema,
    ListEventSubscriptionsResponse: ListEventSubscriptionsResponseSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Subscription: SubscriptionSchema,
    SubscriptionList: SubscriptionListSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=InspectorService.ListEventSubscriptions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetInspectorserviceListeventsubscriptionsModel.ListEventSubscriptionsQuery,
      headers: XAmzTargetInspectorserviceListeventsubscriptionsModel.ListEventSubscriptionsHeaders,
      body: 'ListEventSubscriptionsRequest',
      response: {
        200: 'ListEventSubscriptionsResponse',
        480: 'InternalException',
        481: 'InvalidInputException',
        482: 'AccessDeniedException',
        483: 'NoSuchEntityException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the event subscriptions for the assessment template that is specified by the ARN of the assessment template. For more information, see <a>SubscribeToEvent</a> and <a>UnsubscribeFromEvent</a>.',
        operationId: 'ListEventSubscriptions',
      },
    },
  )
