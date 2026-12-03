import { t, type UnwrapSchema } from 'elysia'

export const DeleteresourcepolicyResourcearnModel = {
  DeleteResourcePolicyQuery: t.Object({
    resourceArn: t.String({
      pattern:
        '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
      minLength: 1,
      maxLength: 255,
    }),
  }),
  DeleteResourcePolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeleteresourcepolicyResourcearnModel = {
  [k in keyof typeof DeleteresourcepolicyResourcearnModel]: UnwrapSchema<
    (typeof DeleteresourcepolicyResourcearnModel)[k]
  >
}
