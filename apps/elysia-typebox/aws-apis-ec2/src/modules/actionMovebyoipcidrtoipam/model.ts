import { t, type UnwrapSchema } from 'elysia'

export const ActionMovebyoipcidrtoipamModel = {
  GET_MoveByoipCidrToIpamQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Cidr: t.String(),
    IpamPoolId: t.String(),
    IpamPoolOwner: t.String(),
    Action: t.Literal('MoveByoipCidrToIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_MoveByoipCidrToIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_MoveByoipCidrToIpamQuery: t.Object({
    Action: t.Literal('MoveByoipCidrToIpam'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_MoveByoipCidrToIpamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionMovebyoipcidrtoipamModel = {
  [k in keyof typeof ActionMovebyoipcidrtoipamModel]: UnwrapSchema<
    (typeof ActionMovebyoipcidrtoipamModel)[k]
  >
}
