import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeleteEventSubscriptionMessageSchema,
  DeleteEventSubscriptionResponseSchema,
  EventCategoriesListSchema,
  EventSubscriptionSchema,
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  SourceIdsListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DeleteeventsubscriptionModel } from './model'

export const xAmzTargetAmazondmsv20160101Deleteeventsubscription = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeleteEventSubscriptionMessage: DeleteEventSubscriptionMessageSchema,
    DeleteEventSubscriptionResponse: DeleteEventSubscriptionResponseSchema,
    EventCategoriesList: EventCategoriesListSchema,
    EventSubscription: EventSubscriptionSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    SourceIdsList: SourceIdsListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101DeleteeventsubscriptionModel.DeleteEventSubscriptionHeaders,
    body: 'DeleteEventSubscriptionMessage',
    response: {
      200: 'DeleteEventSubscriptionResponse',
      480: 'ResourceNotFoundFault',
      481: 'InvalidResourceStateFault',
    },
    detail: {
      tags: [],
      description: ' Deletes an DMS event subscription. ',
      operationId: 'DeleteEventSubscription',
    },
  })
