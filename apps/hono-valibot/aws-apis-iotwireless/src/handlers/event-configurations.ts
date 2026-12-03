import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SidewalkEventNotificationConfigurationsSchema,
  EventNotificationTopicStatusSchema,
  LoRaWANJoinEventNotificationConfigurationsSchema,
  LoRaWANConnectionStatusEventNotificationConfigurationsSchema,
} from '../components'

export const eventConfigurationsHandler = new Hono()
  .get(
    '/event-configurations/:Identifier#identifierType',
    sValidator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
