import { t, type UnwrapSchema } from 'elysia'

export const ActionListendpointsbyplatformapplicationModel = {
  GET_ListEndpointsByPlatformApplicationQuery: t.Object({
    PlatformApplicationArn: t.String(),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListEndpointsByPlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListEndpointsByPlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListEndpointsByPlatformApplicationQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListEndpointsByPlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListEndpointsByPlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListendpointsbyplatformapplicationModel = {
  [k in keyof typeof ActionListendpointsbyplatformapplicationModel]: UnwrapSchema<
    (typeof ActionListendpointsbyplatformapplicationModel)[k]
  >
}
