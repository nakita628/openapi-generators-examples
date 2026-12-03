import { t, type UnwrapSchema } from 'elysia'

export const ActionReleasehostsModel = {
  GET_ReleaseHostsQuery: t.Object({
    HostId: t.Array(t.String()),
    Action: t.Literal('ReleaseHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReleaseHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReleaseHostsQuery: t.Object({
    Action: t.Literal('ReleaseHosts'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReleaseHostsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReleasehostsModel = {
  [k in keyof typeof ActionReleasehostsModel]: UnwrapSchema<(typeof ActionReleasehostsModel)[k]>
}
