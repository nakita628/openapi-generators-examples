import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationSchema } from '../../components/schemas'

export const EventConfigurationsModel = {
  DescribeEventConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateEventConfigurationsBody: t.Object({
    eventConfigurations: t.Optional(
      t.Record(t.String(), ConfigurationSchema, {
        description: 'The new event configuration values.',
      }),
    ),
  }),
} as const

export type EventConfigurationsModel = {
  [k in keyof typeof EventConfigurationsModel]: UnwrapSchema<(typeof EventConfigurationsModel)[k]>
}
