import { t, type UnwrapSchema } from 'elysia'
import {
  LoRaWANConnectionStatusResourceTypeEventConfigurationSchema,
  LoRaWANJoinResourceTypeEventConfigurationSchema,
  SidewalkResourceTypeEventConfigurationSchema,
} from '../../components/schemas'

export const EventConfigurationsResourceTypesModel = {
  GetEventConfigurationByResourceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventConfigurationByResourceTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventConfigurationByResourceTypesBody: t.Object({
    DeviceRegistrationState: t.Optional(
      t.Object(
        {
          Sidewalk: t.Optional(
            t.Intersect([SidewalkResourceTypeEventConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Device registration state resource type event configuration object for enabling or disabling topic.',
        },
      ),
    ),
    Proximity: t.Optional(
      t.Object(
        {
          Sidewalk: t.Optional(
            t.Intersect([SidewalkResourceTypeEventConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Proximity resource type event configuration object for enabling or disabling topic.',
        },
      ),
    ),
    Join: t.Optional(
      t.Object(
        {
          LoRaWAN: t.Optional(
            t.Intersect([LoRaWANJoinResourceTypeEventConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Join resource type event configuration object for enabling or disabling topic.',
        },
      ),
    ),
    ConnectionStatus: t.Optional(
      t.Object(
        {
          LoRaWAN: t.Optional(
            t.Intersect([LoRaWANConnectionStatusResourceTypeEventConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Connection status resource type event configuration object for enabling or disabling topic.',
        },
      ),
    ),
    MessageDeliveryStatus: t.Optional(
      t.Object(
        { Sidewalk: t.Optional(SidewalkResourceTypeEventConfigurationSchema) },
        {
          description:
            'Message delivery status resource type event configuration object for enabling or disabling relevant topic.',
        },
      ),
    ),
  }),
} as const

export type EventConfigurationsResourceTypesModel = {
  [k in keyof typeof EventConfigurationsResourceTypesModel]: UnwrapSchema<
    (typeof EventConfigurationsResourceTypesModel)[k]
  >
}
