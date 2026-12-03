import { t, type UnwrapSchema } from 'elysia'

export const ActionGetipamaddresshistoryModel = {
  GET_GetIpamAddressHistoryQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    Cidr: t.String(),
    IpamScopeId: t.String(),
    VpcId: t.Optional(t.String()),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamAddressHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetIpamAddressHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetIpamAddressHistoryQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('GetIpamAddressHistory'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetIpamAddressHistoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetipamaddresshistoryModel = {
  [k in keyof typeof ActionGetipamaddresshistoryModel]: UnwrapSchema<
    (typeof ActionGetipamaddresshistoryModel)[k]
  >
}
