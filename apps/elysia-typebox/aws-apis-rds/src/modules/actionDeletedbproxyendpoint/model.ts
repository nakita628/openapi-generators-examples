import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbproxyendpointModel = {
  GET_DeleteDBProxyEndpointQuery: t.Object({
    DBProxyEndpointName: t.String({
      pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
      minLength: 1,
      maxLength: 63,
    }),
    Action: t.Literal('DeleteDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBProxyEndpointQuery: t.Object({
    Action: t.Literal('DeleteDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbproxyendpointModel = {
  [k in keyof typeof ActionDeletedbproxyendpointModel]: UnwrapSchema<
    (typeof ActionDeletedbproxyendpointModel)[k]
  >
}
