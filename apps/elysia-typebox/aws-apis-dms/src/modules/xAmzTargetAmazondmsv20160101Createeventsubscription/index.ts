import { Elysia } from 'elysia'
import {
  BooleanSchema,
  BooleanOptionalSchema,
  CreateEventSubscriptionMessageSchema,
  CreateEventSubscriptionResponseSchema,
  EventCategoriesListSchema,
  EventSubscriptionSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  KMSThrottlingFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SourceIdsListSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101CreateeventsubscriptionModel } from './model'

export const xAmzTargetAmazondmsv20160101Createeventsubscription = new Elysia()
  .model({
    Boolean: BooleanSchema,
    BooleanOptional: BooleanOptionalSchema,
    CreateEventSubscriptionMessage: CreateEventSubscriptionMessageSchema,
    CreateEventSubscriptionResponse: CreateEventSubscriptionResponseSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventSubscription: EventSubscriptionSchema,
    KMSAccessDeniedFault: KMSAccessDeniedFaultSchema,
    KMSDisabledFault: KMSDisabledFaultSchema,
    KMSInvalidStateFault: KMSInvalidStateFaultSchema,
    KMSNotFoundFault: KMSNotFoundFaultSchema,
    KMSThrottlingFault: KMSThrottlingFaultSchema,
    ResourceAlreadyExistsFault: ResourceAlreadyExistsFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    SNSInvalidTopicFault: SNSInvalidTopicFaultSchema,
    SNSNoAuthorizationFault: SNSNoAuthorizationFaultSchema,
    SourceIdsList: SourceIdsListSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101CreateeventsubscriptionModel.CreateEventSubscriptionHeaders,
    body: 'CreateEventSubscriptionMessage',
    response: {
      200: 'CreateEventSubscriptionResponse',
      480: 'ResourceQuotaExceededFault',
      481: 'ResourceNotFoundFault',
      482: 'ResourceAlreadyExistsFault',
      483: 'SNSInvalidTopicFault',
      484: 'SNSNoAuthorizationFault',
      485: 'KMSAccessDeniedFault',
      486: 'KMSDisabledFault',
      487: 'KMSInvalidStateFault',
      488: 'KMSNotFoundFault',
      489: 'KMSThrottlingFault',
    },
    detail: {
      tags: [],
      description:
        '<p> Creates an DMS event notification subscription. </p> <p>You can specify the type of source (<code>SourceType</code>) you want to be notified of, provide a list of DMS source IDs (<code>SourceIds</code>) that triggers the events, and provide a list of event categories (<code>EventCategories</code>) for events you want to be notified of. If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType = replication-instance</code> and <code>SourceIdentifier = my-replinstance</code>, you will be notified of all the replication instance events for the specified source. If you specify a <code>SourceType</code> but don\'t specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your DMS sources. If you don\'t specify either <code>SourceType</code> nor <code>SourceIdentifier</code>, you will be notified of events generated from all DMS sources belonging to your customer account.</p> <p>For more information about DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> </p>',
      operationId: 'CreateEventSubscription',
    },
  })
