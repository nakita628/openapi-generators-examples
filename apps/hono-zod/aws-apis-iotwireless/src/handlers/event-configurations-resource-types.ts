import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    '/event-configurations-resource-types',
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
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Device registration state resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Proximity: z
          .object({
            Sidewalk: z
              .intersection(
                SidewalkResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Proximity resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        Join: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANJoinResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Join resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        ConnectionStatus: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Connection status resource type event configuration object for enabling or disabling topic.',
          })
          .exactOptional(),
        MessageDeliveryStatus: z
          .object({ Sidewalk: SidewalkResourceTypeEventConfigurationSchema.exactOptional() })
          .meta({
            description:
              'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
