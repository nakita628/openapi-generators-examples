import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleterouteModel = {
  GET_DeleteRouteQuery: t.Object({
    DestinationCidrBlock: t.Optional(t.String()),
    DestinationIpv6CidrBlock: t.Optional(t.String()),
    DestinationPrefixListId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    RouteTableId: t.String(),
    Action: t.Literal('DeleteRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteRouteQuery: t.Object({
    Action: t.Literal('DeleteRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleterouteModel = {
  [k in keyof typeof ActionDeleterouteModel]: UnwrapSchema<(typeof ActionDeleterouteModel)[k]>
}
