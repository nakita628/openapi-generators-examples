import { t, type UnwrapSchema } from 'elysia'
import { TagQueryConfigurationSchema } from '../../components/schemas'

export const ConfigurationModel = {
  GetConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutConfigurationBody: t.Object({
    configuration: t.Object(
      {
        tagQueryConfiguration: t.Optional(t.Intersect([TagQueryConfigurationSchema, t.Unknown()])),
      },
      { description: ' Includes all of the AppRegistry settings. ' },
    ),
  }),
} as const

export type ConfigurationModel = {
  [k in keyof typeof ConfigurationModel]: UnwrapSchema<(typeof ConfigurationModel)[k]>
}
