import { t, type UnwrapSchema } from 'elysia'

export const UnregisterConnectorModel = {
  UnregisterConnectorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UnregisterConnectorBody: t.Object({
    connectorLabel: t.String({
      pattern: '[a-zA-Z0-9][\\w!@#.-]+',
      maxLength: 256,
      description:
        'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
    }),
    forceDelete: t.Optional(
      t.Boolean({
        description:
          'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
      }),
    ),
  }),
} as const

export type UnregisterConnectorModel = {
  [k in keyof typeof UnregisterConnectorModel]: UnwrapSchema<(typeof UnregisterConnectorModel)[k]>
}
