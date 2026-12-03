import { t, type UnwrapSchema } from 'elysia'

export const ActionModifydbproxyendpointModel = {
  GET_ModifyDBProxyEndpointQuery: t.Object({
    DBProxyEndpointName: t.String({
      pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
      minLength: 1,
      maxLength: 63,
    }),
    NewDBProxyEndpointName: t.Optional(
      t.String({ pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*', minLength: 1, maxLength: 63 }),
    ),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBProxyEndpointQuery: t.Object({
    Action: t.Literal('ModifyDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbproxyendpointModel = {
  [k in keyof typeof ActionModifydbproxyendpointModel]: UnwrapSchema<
    (typeof ActionModifydbproxyendpointModel)[k]
  >
}
