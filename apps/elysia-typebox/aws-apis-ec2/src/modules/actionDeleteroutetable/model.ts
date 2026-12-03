import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteroutetableModel = {
  GET_DeleteRouteTableQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    RouteTableId: t.String(),
    Action: t.Literal('DeleteRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteRouteTableQuery: t.Object({
    Action: t.Literal('DeleteRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteroutetableModel = {
  [k in keyof typeof ActionDeleteroutetableModel]: UnwrapSchema<
    (typeof ActionDeleteroutetableModel)[k]
  >
}
