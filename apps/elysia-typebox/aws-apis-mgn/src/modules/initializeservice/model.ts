import { t, type UnwrapSchema } from 'elysia'

export const InitializeserviceModel = {
  InitializeServiceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type InitializeserviceModel = {
  [k in keyof typeof InitializeserviceModel]: UnwrapSchema<(typeof InitializeserviceModel)[k]>
}
