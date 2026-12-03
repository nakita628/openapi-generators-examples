import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'query',
      v.object({
        identifierType: v.picklist([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: v.optional(v.literal('Sidewalk')),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'query',
      v.object({
        identifierType: v.picklist([
          'PartnerAccountId',
          'DevEui',
          'GatewayEui',
          'WirelessDeviceId',
          'WirelessGatewayId',
        ]),
        partnerType: v.optional(v.literal('Sidewalk')),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          DeviceRegistrationState: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Device registration state event configuration object for enabling and disabling relevant topics.',
            ),
          ),
          Proximity: v.pipe(
            v.partial(
              v.object({
                Sidewalk: v.intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Proximity event configuration object for enabling and disabling relevant topics.',
            ),
          ),
          Join: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANJoinEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Join event configuration object for enabling or disabling topic.'),
          ),
          ConnectionStatus: v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                    ),
                  ),
                ]),
                WirelessGatewayIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Connection status event configuration object for enabling or disabling topic.',
            ),
          ),
          MessageDeliveryStatus: v.pipe(
            v.partial(
              v.object({
                Sidewalk: SidewalkEventNotificationConfigurationsSchema,
                WirelessDeviceIdEventTopic: v.intersect([
                  EventNotificationTopicStatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Message delivery status event configuration object for enabling and disabling relevant topics.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
