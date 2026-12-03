import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbclusterendpointModel = {
  GET_ModifyDBClusterEndpointQuery: t.Object({
    DBClusterEndpointIdentifier: t.String(),
    EndpointType: t.Optional(t.String()),
    StaticMembers: t.Optional(t.Array(t.String())),
    ExcludedMembers: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBClusterEndpointQuery: t.Object({
    Action: t.Literal('ModifyDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbclusterendpointModel = {
  [k in keyof typeof ActionModifydbclusterendpointModel]: UnwrapSchema<
    (typeof ActionModifydbclusterendpointModel)[k]
  >
}
