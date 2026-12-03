import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbclusterendpointModel = {
  GET_DeleteDBClusterEndpointQuery: t.Object({
    DBClusterEndpointIdentifier: t.String(),
    Action: t.Literal('DeleteDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBClusterEndpointQuery: t.Object({
    Action: t.Literal('DeleteDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbclusterendpointModel = {
  [k in keyof typeof ActionDeletedbclusterendpointModel]: UnwrapSchema<
    (typeof ActionDeletedbclusterendpointModel)[k]
  >
}
