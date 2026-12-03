import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionCreateplatformendpointModel = {
  GET_CreatePlatformEndpointQuery: t.Object({
    PlatformApplicationArn: t.String(),
    Token: t.String(),
    CustomUserData: t.Optional(t.String()),
    Attributes: t.Optional(t.Record(t.String(), StringSchema)),
    Action: t.Literal('CreatePlatformEndpoint'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_CreatePlatformEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePlatformEndpointQuery: t.Object({
    Action: t.Literal('CreatePlatformEndpoint'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_CreatePlatformEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateplatformendpointModel = {
  [k in keyof typeof ActionCreateplatformendpointModel]: UnwrapSchema<
    (typeof ActionCreateplatformendpointModel)[k]
  >
}
