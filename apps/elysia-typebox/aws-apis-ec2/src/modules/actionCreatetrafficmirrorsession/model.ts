import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetrafficmirrorsessionModel = {
  GET_CreateTrafficMirrorSessionQuery: t.Object({
    NetworkInterfaceId: t.String(),
    TrafficMirrorTargetId: t.String(),
    TrafficMirrorFilterId: t.String(),
    PacketLength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    SessionNumber: t.Integer({ maximum: 9007199254740991 }),
    VirtualNetworkId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Description: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTrafficMirrorSessionQuery: t.Object({
    Action: t.Literal('CreateTrafficMirrorSession'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTrafficMirrorSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetrafficmirrorsessionModel = {
  [k in keyof typeof ActionCreatetrafficmirrorsessionModel]: UnwrapSchema<
    (typeof ActionCreatetrafficmirrorsessionModel)[k]
  >
}
