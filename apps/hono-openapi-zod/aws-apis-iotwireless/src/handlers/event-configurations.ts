import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  GetResourceEventConfigurationResponseSchema,
  UpdateResourceEventConfigurationResponseSchema,
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
} from '../components'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    describeRoute({
      operationId: 'GetResourceEventConfiguration',
      description: 'Get the event configuration for a particular resource identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetResourceEventConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ Identifier: z.string().max(256) })),
    validator(
      'query',
      z.object({
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event-configurations/:Identifier#identifierType',
    describeRoute({
      operationId: 'UpdateResourceEventConfiguration',
      description: 'Update the event configuration for a particular resource identifier.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(UpdateResourceEventConfigurationResponseSchema),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ Identifier: z.string().max(256) })),
    validator(
      'query',
      z.object({
        identifierType: z.enum([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: z.literal('Sidewalk').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        DeviceRegistrationState: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Join event configuration object for enabling or disabling topic.' })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
            WirelessGatewayIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({
            Sidewalk: SidewalkEventNotificationConfigurationsSchema.exactOptional(),
            WirelessDeviceIdEventTopic: z
              .intersection(
                EventNotificationTopicStatusSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Message delivery status event configuration object for enabling and disabling relevant topics.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
