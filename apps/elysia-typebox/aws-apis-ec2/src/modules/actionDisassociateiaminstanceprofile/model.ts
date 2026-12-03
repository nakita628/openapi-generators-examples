import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociateiaminstanceprofileModel = {
  GET_DisassociateIamInstanceProfileQuery: t.Object({
    AssociationId: t.String(),
    Action: t.Literal('DisassociateIamInstanceProfile'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateIamInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateIamInstanceProfileQuery: t.Object({
    Action: t.Literal('DisassociateIamInstanceProfile'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateIamInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociateiaminstanceprofileModel = {
  [k in keyof typeof ActionDisassociateiaminstanceprofileModel]: UnwrapSchema<
    (typeof ActionDisassociateiaminstanceprofileModel)[k]
  >
}
