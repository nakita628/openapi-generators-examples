import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatetrunkinterfaceModel = {
  GET_AssociateTrunkInterfaceQuery: t.Object({
    BranchInterfaceId: t.String(),
    TrunkInterfaceId: t.String(),
    VlanId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    GreKey: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateTrunkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateTrunkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateTrunkInterfaceQuery: t.Object({
    Action: t.Literal('AssociateTrunkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateTrunkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatetrunkinterfaceModel = {
  [k in keyof typeof ActionAssociatetrunkinterfaceModel]: UnwrapSchema<
    (typeof ActionAssociatetrunkinterfaceModel)[k]
  >
}
