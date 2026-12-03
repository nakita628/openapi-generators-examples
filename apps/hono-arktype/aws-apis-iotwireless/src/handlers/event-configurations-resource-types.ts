import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SidewalkResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
} from '../components'

export const eventConfigurationsResourceTypesHandler = new Hono()
  .get(
    '/event-configurations-resource-types',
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
    '/event-configurations-resource-types',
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
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
            ),
          ),
        }).describe(
          'Device registration state resource type event configuration object for enabling or disabling topic.',
        ),
        'Proximity?': type({
          'Sidewalk?': type(SidewalkResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
            ),
          ),
        }).describe(
          'Proximity resource type event configuration object for enabling or disabling topic.',
        ),
        'Join?': type({
          'LoRaWAN?': type(LoRaWANJoinResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Join resource type event configuration object for enabling or disabling topic.',
        ),
        'ConnectionStatus?': type({
          'LoRaWAN?': type(LoRaWANConnectionStatusResourceTypeEventConfigurationSchema).and(
            type('unknown').describe(
              'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
            ),
          ),
        }).describe(
          'Connection status resource type event configuration object for enabling or disabling topic.',
        ),
        'MessageDeliveryStatus?': type({
          'Sidewalk?': SidewalkResourceTypeEventConfigurationSchema,
        }).describe(
          'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
