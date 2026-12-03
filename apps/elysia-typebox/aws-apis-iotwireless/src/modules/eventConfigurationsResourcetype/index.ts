import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConnectionStatusEventConfigurationSchema,
  DeviceRegistrationStateEventConfigurationSchema,
  EventConfigurationItemSchema,
  EventConfigurationsListSchema,
  EventNotificationItemConfigurationsSchema,
  EventNotificationPartnerTypeSchema,
  EventNotificationTopicStatusSchema,
  IdentifierSchema,
  IdentifierTypeSchema,
  InternalServerExceptionSchema,
  JoinEventConfigurationSchema,
  ListEventConfigurationsResponseSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  MessageDeliveryStatusEventConfigurationSchema,
  NextTokenSchema,
  ProximityEventConfigurationSchema,
  SidewalkEventNotificationConfigurationsSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { EventConfigurationsResourcetypeModel } from './model'

export const eventConfigurationsResourcetype = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConnectionStatusEventConfiguration: ConnectionStatusEventConfigurationSchema,
    DeviceRegistrationStateEventConfiguration: DeviceRegistrationStateEventConfigurationSchema,
    EventConfigurationItem: EventConfigurationItemSchema,
    EventConfigurationsList: EventConfigurationsListSchema,
    EventNotificationItemConfigurations: EventNotificationItemConfigurationsSchema,
    EventNotificationPartnerType: EventNotificationPartnerTypeSchema,
    EventNotificationTopicStatus: EventNotificationTopicStatusSchema,
    Identifier: IdentifierSchema,
    IdentifierType: IdentifierTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    JoinEventConfiguration: JoinEventConfigurationSchema,
    ListEventConfigurationsResponse: ListEventConfigurationsResponseSchema,
    LoRaWANConnectionStatusEventNotificationConfigurations:
      LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
    LoRaWANJoinEventNotificationConfigurations: LoRaWANJoinEventNotificationConfigurationsSchema,
    MessageDeliveryStatusEventConfiguration: MessageDeliveryStatusEventConfigurationSchema,
    NextToken: NextTokenSchema,
    ProximityEventConfiguration: ProximityEventConfigurationSchema,
    SidewalkEventNotificationConfigurations: SidewalkEventNotificationConfigurationsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/event-configurations#resourceType', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventConfigurationsResourcetypeModel.ListEventConfigurationsQuery,
    headers: EventConfigurationsResourcetypeModel.ListEventConfigurationsHeaders,
    response: {
      200: 'ListEventConfigurationsResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'List event configurations where at least one event topic has been enabled.',
      operationId: 'ListEventConfigurations',
    },
  })
