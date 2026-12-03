import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
} from '../components'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    tbValidator('param', Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Union([
          Type.Literal('PartnerAccountId'),
          Type.Literal('DevEui'),
          Type.Literal('GatewayEui'),
          Type.Literal('WirelessDeviceId'),
          Type.Literal('WirelessGatewayId'),
        ]),
        partnerType: Type.Optional(Type.Literal('Sidewalk')),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event-configurations/:Identifier#identifierType',
    tbValidator('param', Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Union([
          Type.Literal('PartnerAccountId'),
          Type.Literal('DevEui'),
          Type.Literal('GatewayEui'),
          Type.Literal('WirelessDeviceId'),
          Type.Literal('WirelessGatewayId'),
        ]),
        partnerType: Type.Optional(Type.Literal('Sidewalk')),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeviceRegistrationState: Type.Optional(
          Type.Object(
            {
              Sidewalk: Type.Optional(
                Type.Intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  Type.Any({
                    description:
                      'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
                ]),
              ),
              WirelessDeviceIdEventTopic: Type.Optional(
                Type.Intersect([
                  EventNotificationTopicStatusSchema,
                  Type.Any({
                    description:
                      'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Device registration state event configuration object for enabling and disabling relevant topics.',
            },
          ),
        ),
        Proximity: Type.Optional(
          Type.Object(
            {
              Sidewalk: Type.Optional(
                Type.Intersect([
                  SidewalkEventNotificationConfigurationsSchema,
                  Type.Any({
                    description:
                      'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
                ]),
              ),
              WirelessDeviceIdEventTopic: Type.Optional(
                Type.Intersect([
                  EventNotificationTopicStatusSchema,
                  Type.Any({
                    description:
                      'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Proximity event configuration object for enabling and disabling relevant topics.',
            },
          ),
        ),
        Join: Type.Optional(
          Type.Object(
            {
              LoRaWAN: Type.Optional(
                Type.Intersect([
                  LoRaWANJoinEventNotificationConfigurationsSchema,
                  Type.Any({
                    description:
                      'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
                ]),
              ),
              WirelessDeviceIdEventTopic: Type.Optional(
                Type.Intersect([
                  EventNotificationTopicStatusSchema,
                  Type.Any({
                    description:
                      'Denotes whether the wireless device ID join event topic is enabled or disabled.',
                  }),
                ]),
              ),
            },
            { description: 'Join event configuration object for enabling or disabling topic.' },
          ),
        ),
        ConnectionStatus: Type.Optional(
          Type.Object(
            {
              LoRaWAN: Type.Optional(
                Type.Intersect([
                  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
                  Type.Any({
                    description:
                      'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
                ]),
              ),
              WirelessGatewayIdEventTopic: Type.Optional(
                Type.Intersect([
                  EventNotificationTopicStatusSchema,
                  Type.Any({
                    description:
                      'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Connection status event configuration object for enabling or disabling topic.',
            },
          ),
        ),
        MessageDeliveryStatus: Type.Optional(
          Type.Object(
            {
              Sidewalk: Type.Optional(SidewalkEventNotificationConfigurationsSchema),
              WirelessDeviceIdEventTopic: Type.Optional(
                Type.Intersect([
                  EventNotificationTopicStatusSchema,
                  Type.Any({
                    description:
                      'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Message delivery status event configuration object for enabling and disabling relevant topics.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
