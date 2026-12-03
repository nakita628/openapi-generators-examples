import { t, type UnwrapSchema } from 'elysia'

export const DeleteConnectorProfileModel = {
  DeleteConnectorProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteConnectorProfileBody: t.Object({
    connectorProfileName: t.String({
      pattern: '[\\w/!@#+=.-]+',
      maxLength: 256,
      description:
        ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
    }),
    forceDelete: t.Optional(
      t.Boolean({
        description:
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
      }),
    ),
  }),
} as const

export type DeleteConnectorProfileModel = {
  [k in keyof typeof DeleteConnectorProfileModel]: UnwrapSchema<
    (typeof DeleteConnectorProfileModel)[k]
  >
}
