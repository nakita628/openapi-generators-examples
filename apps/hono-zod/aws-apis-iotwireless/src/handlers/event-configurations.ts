import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
} from '../components'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    sValidator('param', z.object({ Identifier: z.string().max(256) })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ Identifier: z.string().max(256) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
