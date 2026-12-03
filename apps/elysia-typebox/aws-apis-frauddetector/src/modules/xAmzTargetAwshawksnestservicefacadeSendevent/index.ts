import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  EntitySchema,
  EventVariableMapSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SendEventRequestSchema,
  SendEventResultSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  EntityRestrictedStringSchema,
  IdentifierSchema,
  ListOfEntitiesSchema,
  StringSchema,
  UtcTimestampISO8601Schema,
  VariableValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeSendeventModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeSendevent = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    Entity: EntitySchema,
    EventVariableMap: EventVariableMapSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SendEventRequest: SendEventRequestSchema,
    SendEventResult: SendEventResultSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    EntityRestrictedString: EntityRestrictedStringSchema,
    Identifier: IdentifierSchema,
    ListOfEntities: ListOfEntitiesSchema,
    String: StringSchema,
    UtcTimestampISO8601: UtcTimestampISO8601Schema,
    VariableValue: VariableValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.SendEvent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeSendeventModel.SendEventHeaders,
    body: 'SendEventRequest',
    response: {
      200: 'SendEventResult',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use <code>SendEvent</code> to upload a historical dataset, which you can then later use to train a model.',
      operationId: 'SendEvent',
    },
  })
