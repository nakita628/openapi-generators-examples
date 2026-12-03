import { t, type UnwrapSchema } from 'elysia'

export const DeviceAuthorizationModel = {
  StartDeviceAuthorizationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartDeviceAuthorizationBody: t.Object({
    clientId: t.String({
      description:
        'The unique identifier string for the client that is registered with IAM Identity Center. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
    }),
    clientSecret: t.String({
      description:
        'A secret string that is generated for the client. This value should come from the persisted result of the <a>RegisterClient</a> API operation.',
    }),
    startUrl: t.String({
      description:
        'The URL for the AWS access portal. For more information, see <a href="https://docs.aws.amazon.com/singlesignon/latest/userguide/using-the-portal.html">Using the AWS access portal</a> in the <i>IAM Identity Center User Guide</i>.',
    }),
  }),
} as const

export type DeviceAuthorizationModel = {
  [k in keyof typeof DeviceAuthorizationModel]: UnwrapSchema<(typeof DeviceAuthorizationModel)[k]>
}
