import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
} from '../components'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    sValidator(
      'param',
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        identifierType:
          "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
        'partnerType?': "'Sidewalk'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event-configurations/:Identifier#identifierType',
    sValidator(
      'param',
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        identifierType:
          "'PartnerAccountId' | 'DevEui' | 'GatewayEui' | 'WirelessDeviceId' | 'WirelessGatewayId'",
        'partnerType?': "'Sidewalk'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'DeviceRegistrationState?': type({
          'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Device registration state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID device registration state event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Device registration state event configuration object for enabling and disabling relevant topics.',
        ),
        'Proximity?': type({
          'Sidewalk?': type(SidewalkEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Proximity event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID proximity event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Proximity event configuration object for enabling and disabling relevant topics.',
        ),
        'Join?': type({
          'LoRaWAN?': type(LoRaWANJoinEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Join event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID join event topic is enabled or disabled.',
            ),
          ),
        }).describe('Join event configuration object for enabling or disabling topic.'),
        'ConnectionStatus?': type({
          'LoRaWAN?': type(LoRaWANConnectionStatusEventNotificationConfigurationsSchema).and(
            type('unknown').describe(
              'Connection status event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
          'WirelessGatewayIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless gateway ID connection status event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Connection status event configuration object for enabling or disabling topic.',
        ),
        'MessageDeliveryStatus?': type({
          'Sidewalk?': SidewalkEventNotificationConfigurationsSchema,
          'WirelessDeviceIdEventTopic?': type(EventNotificationTopicStatusSchema).and(
            type('unknown').describe(
              'Denotes whether the wireless device ID message delivery status event topic is enabled or disabled.',
            ),
          ),
        }).describe(
          'Message delivery status event configuration object for enabling and disabling relevant topics.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
