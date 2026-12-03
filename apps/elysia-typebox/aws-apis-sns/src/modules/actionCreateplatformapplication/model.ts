import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionCreateplatformapplicationModel = {
  GET_CreatePlatformApplicationQuery: t.Object({
    Name: t.String(),
    Platform: t.String(),
    Attributes: t.Record(t.String(), StringSchema),
    Action: t.Literal('CreatePlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_CreatePlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreatePlatformApplicationQuery: t.Object({
    Action: t.Literal('CreatePlatformApplication'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_CreatePlatformApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateplatformapplicationModel = {
  [k in keyof typeof ActionCreateplatformapplicationModel]: UnwrapSchema<
    (typeof ActionCreateplatformapplicationModel)[k]
  >
}
