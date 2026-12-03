import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesubnetModel = {
  GET_DeleteSubnetQuery: t.Object({
    SubnetId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSubnetQuery: t.Object({
    Action: t.Literal('DeleteSubnet'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteSubnetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesubnetModel = {
  [k in keyof typeof ActionDeletesubnetModel]: UnwrapSchema<(typeof ActionDeletesubnetModel)[k]>
}
