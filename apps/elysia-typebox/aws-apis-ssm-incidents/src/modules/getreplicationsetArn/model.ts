import { t, type UnwrapSchema } from 'elysia'

export const GetreplicationsetArnModel = {
  GetReplicationSetQuery: t.Object({
    arn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
    }),
  }),
  GetReplicationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type GetreplicationsetArnModel = {
  [k in keyof typeof GetreplicationsetArnModel]: UnwrapSchema<(typeof GetreplicationsetArnModel)[k]>
}
