import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntitySchema,
  EventSchema,
  EventAttributeMapSchema,
  GetEventRequestSchema,
  GetEventResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AttributeValueSchema,
  EntityRestrictedStringSchema,
  ListOfEntitiesSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGeteventModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Entity: EntitySchema,
    Event: EventSchema,
    EventAttributeMap: EventAttributeMapSchema,
    GetEventRequest: GetEventRequestSchema,
    GetEventResult: GetEventResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    AttributeValue: AttributeValueSchema,
    EntityRestrictedString: EntityRestrictedStringSchema,
    ListOfEntities: ListOfEntitiesSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeGeteventModel.GetEventHeaders,
    body: 'GetEventRequest',
    response: {
      200: 'GetEventResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results.',
      operationId: 'GetEvent',
    },
  })
