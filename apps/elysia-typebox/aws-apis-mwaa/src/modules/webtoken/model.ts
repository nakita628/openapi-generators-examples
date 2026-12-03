import { t, type UnwrapSchema } from 'elysia'

export const WebtokenModel = {
  CreateWebLoginTokenParams: t.Object({
    Name: t.String({ pattern: '^[a-zA-Z][0-9a-zA-Z-_]*$', minLength: 1, maxLength: 80 }),
  }),
  CreateWebLoginTokenHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type WebtokenModel = {
  [k in keyof typeof WebtokenModel]: UnwrapSchema<(typeof WebtokenModel)[k]>
}
