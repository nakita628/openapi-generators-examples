import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizeendpointaccessModel = {
  GET_AuthorizeEndpointAccessQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    Account: t.String({ maxLength: 2147483647 }),
    VpcIds: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    Action: t.Literal('AuthorizeEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_AuthorizeEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeEndpointAccessQuery: t.Object({
    Action: t.Literal('AuthorizeEndpointAccess'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_AuthorizeEndpointAccessHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizeendpointaccessModel = {
  [k in keyof typeof ActionAuthorizeendpointaccessModel]: UnwrapSchema<
    (typeof ActionAuthorizeendpointaccessModel)[k]
  >
}
