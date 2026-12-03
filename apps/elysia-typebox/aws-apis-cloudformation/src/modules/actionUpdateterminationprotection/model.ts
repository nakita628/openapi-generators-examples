import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateterminationprotectionModel = {
  GET_UpdateTerminationProtectionQuery: t.Object({
    EnableTerminationProtection: t.Boolean(),
    StackName: t.String({
      pattern: '([a-zA-Z][-a-zA-Z0-9]*)|(arn:\\b(aws|aws-us-gov|aws-cn)\\b:[-a-zA-Z0-9:/._+]*)',
      minLength: 1,
    }),
    Action: t.Literal('UpdateTerminationProtection'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_UpdateTerminationProtectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateTerminationProtectionQuery: t.Object({
    Action: t.Literal('UpdateTerminationProtection'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_UpdateTerminationProtectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateterminationprotectionModel = {
  [k in keyof typeof ActionUpdateterminationprotectionModel]: UnwrapSchema<
    (typeof ActionUpdateterminationprotectionModel)[k]
  >
}
