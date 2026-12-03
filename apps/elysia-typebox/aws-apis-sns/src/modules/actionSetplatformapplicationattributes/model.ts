import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionSetplatformapplicationattributesModel = {
  GET_SetPlatformApplicationAttributesQuery: t.Object({
    PlatformApplicationArn: t.String(),
    Attributes: t.Record(t.String(), StringSchema),
    Action: t.Literal('SetPlatformApplicationAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SetPlatformApplicationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetPlatformApplicationAttributesQuery: t.Object({
    Action: t.Literal('SetPlatformApplicationAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SetPlatformApplicationAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetplatformapplicationattributesModel = {
  [k in keyof typeof ActionSetplatformapplicationattributesModel]: UnwrapSchema<
    (typeof ActionSetplatformapplicationattributesModel)[k]
  >
}
