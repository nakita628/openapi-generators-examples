import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  SidewalkResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
} from '../components'

export const eventConfigurationsResourceTypesHandler = new Hono()
  .get(
    '/event-configurations-resource-types',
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
    '/event-configurations-resource-types',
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
                  SidewalkResourceTypeEventConfigurationSchema,
                  Type.Any({
                    description:
                      'Device registration resource type state event configuration object for enabling or disabling Sidewalk related event topics.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Device registration state resource type event configuration object for enabling or disabling topic.',
            },
          ),
        ),
        Proximity: Type.Optional(
          Type.Object(
            {
              Sidewalk: Type.Optional(
                Type.Intersect([
                  SidewalkResourceTypeEventConfigurationSchema,
                  Type.Any({
                    description:
                      'Proximity resource type event configuration object for enabling and disabling wireless device topic.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Proximity resource type event configuration object for enabling or disabling topic.',
            },
          ),
        ),
        Join: Type.Optional(
          Type.Object(
            {
              LoRaWAN: Type.Optional(
                Type.Intersect([
                  LoRaWANJoinResourceTypeEventConfigurationSchema,
                  Type.Any({
                    description:
                      'Join resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Join resource type event configuration object for enabling or disabling topic.',
            },
          ),
        ),
        ConnectionStatus: Type.Optional(
          Type.Object(
            {
              LoRaWAN: Type.Optional(
                Type.Intersect([
                  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
                  Type.Any({
                    description:
                      'Connection status resource type event configuration object for enabling or disabling LoRaWAN related event topics.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Connection status resource type event configuration object for enabling or disabling topic.',
            },
          ),
        ),
        MessageDeliveryStatus: Type.Optional(
          Type.Object(
            { Sidewalk: Type.Optional(SidewalkResourceTypeEventConfigurationSchema) },
            {
              description:
                'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
