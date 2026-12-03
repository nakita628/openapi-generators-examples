import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConnectionStatusResourceTypeEventConfigurationSchema,
  DeviceRegistrationStateResourceTypeEventConfigurationSchema,
  EventNotificationTopicStatusSchema,
  GetEventConfigurationByResourceTypesResponseSchema,
  InternalServerExceptionSchema,
  JoinResourceTypeEventConfigurationSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  MessageDeliveryStatusResourceTypeEventConfigurationSchema,
  ProximityResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
  ThrottlingExceptionSchema,
  UpdateEventConfigurationByResourceTypesResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { EventConfigurationsResourceTypesModel } from './model'

export const eventConfigurationsResourceTypes = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConnectionStatusResourceTypeEventConfiguration:
      ConnectionStatusResourceTypeEventConfigurationSchema,
    DeviceRegistrationStateResourceTypeEventConfiguration:
      DeviceRegistrationStateResourceTypeEventConfigurationSchema,
    EventNotificationTopicStatus: EventNotificationTopicStatusSchema,
    GetEventConfigurationByResourceTypesResponse:
      GetEventConfigurationByResourceTypesResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    JoinResourceTypeEventConfiguration: JoinResourceTypeEventConfigurationSchema,
    LoRaWANConnectionStatusResourceTypeEventConfiguration:
      LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
    LoRaWANJoinResourceTypeEventConfiguration: LoRaWANJoinResourceTypeEventConfigurationSchema,
    MessageDeliveryStatusResourceTypeEventConfiguration:
      MessageDeliveryStatusResourceTypeEventConfigurationSchema,
    ProximityResourceTypeEventConfiguration: ProximityResourceTypeEventConfigurationSchema,
    SidewalkResourceTypeEventConfiguration: SidewalkResourceTypeEventConfigurationSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateEventConfigurationByResourceTypesResponse:
      UpdateEventConfigurationByResourceTypesResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/event-configurations-resource-types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: EventConfigurationsResourceTypesModel.GetEventConfigurationByResourceTypesHeaders,
    response: {
      200: 'GetEventConfigurationByResourceTypesResponse',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Get the event configuration based on resource types.',
      operationId: 'GetEventConfigurationByResourceTypes',
    },
  })
  .patch('/event-configurations-resource-types', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EventConfigurationsResourceTypesModel.UpdateEventConfigurationByResourceTypesHeaders,
    body: EventConfigurationsResourceTypesModel.UpdateEventConfigurationByResourceTypesBody,
    response: {
      204: 'UpdateEventConfigurationByResourceTypesResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Update the event configuration based on resource types.',
      operationId: 'UpdateEventConfigurationByResourceTypes',
    },
  })
