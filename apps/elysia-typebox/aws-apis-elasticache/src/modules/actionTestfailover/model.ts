import { t, type UnwrapSchema } from 'elysia'

export const ActionTestfailoverModel = {
  GET_TestFailoverQuery: t.Object({
    ReplicationGroupId: t.String(),
    NodeGroupId: t.String({ pattern: '\\d+', minLength: 1, maxLength: 4 }),
    Action: t.Literal('TestFailover'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_TestFailoverHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TestFailoverQuery: t.Object({
    Action: t.Literal('TestFailover'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_TestFailoverHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTestfailoverModel = {
  [k in keyof typeof ActionTestfailoverModel]: UnwrapSchema<(typeof ActionTestfailoverModel)[k]>
}
