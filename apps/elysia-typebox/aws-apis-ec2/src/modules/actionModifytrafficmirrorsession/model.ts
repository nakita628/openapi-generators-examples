import { t, type UnwrapSchema } from 'elysia'

export const ActionModifytrafficmirrorsessionModel = {
  GET_ModifyTrafficMirrorSessionQuery: t.Object({
    TrafficMirrorSessionId: t.String(),
    TrafficMirrorTargetId: t.Optional(t.String()),
    TrafficMirrorFilterId: t.Optional(t.String()),
    PacketLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SessionNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    VirtualNetworkId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Description: t.Optional(t.String()),
    RemoveField: t.Optional(
      t.Array(
        t.UnionEnum(['packet-length', 'description', 'virtual-network-id'], { default: undefined }),
      ),
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTrafficMirrorSessionQuery: t.Object({
    Action: t.Literal('ModifyTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytrafficmirrorsessionModel = {
  [k in keyof typeof ActionModifytrafficmirrorsessionModel]: UnwrapSchema<
    (typeof ActionModifytrafficmirrorsessionModel)[k]
  >
}
