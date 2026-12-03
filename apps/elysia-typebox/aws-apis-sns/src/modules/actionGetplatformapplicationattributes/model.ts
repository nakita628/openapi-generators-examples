import { t, type UnwrapSchema } from 'elysia'

export const ActionGetplatformapplicationattributesModel = {
  GET_GetPlatformApplicationAttributesQuery: t.Object({
    PlatformApplicationArn: t.String(),
    Action: t.Literal('GetPlatformApplicationAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetPlatformApplicationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetPlatformApplicationAttributesQuery: t.Object({
    Action: t.Literal('GetPlatformApplicationAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetPlatformApplicationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetplatformapplicationattributesModel = {
  [k in keyof typeof ActionGetplatformapplicationattributesModel]: UnwrapSchema<
    (typeof ActionGetplatformapplicationattributesModel)[k]
  >
}
