import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  EventIngestionSchema,
  InternalServerExceptionSchema,
  ListOfStringsSchema,
  NonEmptyListOfStringsSchema,
  PutEventTypeRequestSchema,
  PutEventTypeResultSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadePuteventtypeModel } from './model'

export const xAmzTargetAwshawksnestservicefacadePuteventtype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    EventIngestion: EventIngestionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOfStrings: ListOfStringsSchema,
    NonEmptyListOfStrings: NonEmptyListOfStringsSchema,
    PutEventTypeRequest: PutEventTypeRequestSchema,
    PutEventTypeResult: PutEventTypeResultSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.PutEventType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadePuteventtypeModel.PutEventTypeHeaders,
    body: 'PutEventTypeRequest',
    response: {
      200: 'PutEventTypeResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications.',
      operationId: 'PutEventType',
    },
  })
