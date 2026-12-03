import { Elysia } from 'elysia'
import {
  BooleanSchema,
  BooleanOptionalSchema,
  EventCategoriesListSchema,
  EventSubscriptionSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  KMSThrottlingFaultSchema,
  ModifyEventSubscriptionMessageSchema,
  ModifyEventSubscriptionResponseSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SourceIdsListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101ModifyeventsubscriptionModel } from './model'

export const xAmzTargetAmazondmsv20160101Modifyeventsubscription = new Elysia()
  .model({
    Boolean: BooleanSchema,
    BooleanOptional: BooleanOptionalSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventSubscription: EventSubscriptionSchema,
    KMSAccessDeniedFault: KMSAccessDeniedFaultSchema,
    KMSDisabledFault: KMSDisabledFaultSchema,
    KMSInvalidStateFault: KMSInvalidStateFaultSchema,
    KMSNotFoundFault: KMSNotFoundFaultSchema,
    KMSThrottlingFault: KMSThrottlingFaultSchema,
    ModifyEventSubscriptionMessage: ModifyEventSubscriptionMessageSchema,
    ModifyEventSubscriptionResponse: ModifyEventSubscriptionResponseSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    SNSInvalidTopicFault: SNSInvalidTopicFaultSchema,
    SNSNoAuthorizationFault: SNSNoAuthorizationFaultSchema,
    SourceIdsList: SourceIdsListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101ModifyeventsubscriptionModel.ModifyEventSubscriptionHeaders,
    body: 'ModifyEventSubscriptionMessage',
    response: {
      200: 'ModifyEventSubscriptionResponse',
      480: 'ResourceQuotaExceededFault',
      481: 'ResourceNotFoundFault',
      482: 'SNSInvalidTopicFault',
      483: 'SNSNoAuthorizationFault',
      484: 'KMSAccessDeniedFault',
      485: 'KMSDisabledFault',
      486: 'KMSInvalidStateFault',
      487: 'KMSNotFoundFault',
      488: 'KMSThrottlingFault',
    },
    detail: {
      tags: [],
      description: 'Modifies an existing DMS event notification subscription. ',
      operationId: 'ModifyEventSubscription',
    },
  })
