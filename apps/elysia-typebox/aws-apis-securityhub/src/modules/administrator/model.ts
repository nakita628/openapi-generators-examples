import { t, type UnwrapSchema } from 'elysia'

export const AdministratorModel = {
  GetAdministratorAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptAdministratorInvitationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AcceptAdministratorInvitationBody: t.Object({
    AdministratorId: t.String({
      pattern: '.*\\S.*',
      description:
        'The account ID of the Security Hub administrator account that sent the invitation.',
    }),
    InvitationId: t.String({
      pattern: '.*\\S.*',
      description:
        'The identifier of the invitation sent from the Security Hub administrator account.',
    }),
  }),
  DisassociateFromAdministratorAccountHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AdministratorModel = {
  [k in keyof typeof AdministratorModel]: UnwrapSchema<(typeof AdministratorModel)[k]>
}
