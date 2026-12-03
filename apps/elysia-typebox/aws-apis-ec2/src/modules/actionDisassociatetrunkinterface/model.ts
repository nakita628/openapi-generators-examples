import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatetrunkinterfaceModel = {
  GET_DisassociateTrunkInterfaceQuery: t.Object({
    AssociationId: t.String(),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateTrunkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateTrunkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateTrunkInterfaceQuery: t.Object({
    Action: t.Literal('DisassociateTrunkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateTrunkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatetrunkinterfaceModel = {
  [k in keyof typeof ActionDisassociatetrunkinterfaceModel]: UnwrapSchema<
    (typeof ActionDisassociatetrunkinterfaceModel)[k]
  >
}
