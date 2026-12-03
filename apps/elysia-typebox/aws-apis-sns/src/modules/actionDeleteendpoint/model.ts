import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteendpointModel = {
  GET_DeleteEndpointQuery: t.Object({
    EndpointArn: t.String(),
    Action: t.Literal('DeleteEndpoint'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_DeleteEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteEndpointQuery: t.Object({
    Action: t.Literal('DeleteEndpoint'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_DeleteEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteendpointModel = {
  [k in keyof typeof ActionDeleteendpointModel]: UnwrapSchema<(typeof ActionDeleteendpointModel)[k]>
}
