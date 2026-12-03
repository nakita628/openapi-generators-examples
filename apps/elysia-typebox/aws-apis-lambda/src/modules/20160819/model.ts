import { t, type UnwrapSchema } from 'elysia'

export const _20160819Model = {
  GetAccountSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type _20160819Model = {
  [k in keyof typeof _20160819Model]: UnwrapSchema<(typeof _20160819Model)[k]>
}
