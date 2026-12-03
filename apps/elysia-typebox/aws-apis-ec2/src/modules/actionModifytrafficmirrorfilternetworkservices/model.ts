import { t, type UnwrapSchema } from 'elysia'

export const ActionModifytrafficmirrorfilternetworkservicesModel = {
  GET_ModifyTrafficMirrorFilterNetworkServicesQuery: t.Object({
    TrafficMirrorFilterId: t.String(),
    AddNetworkService: t.Optional(t.Array(t.Literal('amazon-dns'))),
    RemoveNetworkService: t.Optional(t.Array(t.Literal('amazon-dns'))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyTrafficMirrorFilterNetworkServices'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyTrafficMirrorFilterNetworkServicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTrafficMirrorFilterNetworkServicesQuery: t.Object({
    Action: t.Literal('ModifyTrafficMirrorFilterNetworkServices'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyTrafficMirrorFilterNetworkServicesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytrafficmirrorfilternetworkservicesModel = {
  [k in keyof typeof ActionModifytrafficmirrorfilternetworkservicesModel]: UnwrapSchema<
    (typeof ActionModifytrafficmirrorfilternetworkservicesModel)[k]
  >
}
