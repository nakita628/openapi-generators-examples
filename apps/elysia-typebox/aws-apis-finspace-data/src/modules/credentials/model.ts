import { t, type UnwrapSchema } from 'elysia'

export const CredentialsModel = {
  GetProgrammaticAccessCredentialsQuery: t.Object({
    durationInMinutes: t.Optional(t.Integer({ minimum: 60, maximum: 720 })),
    environmentId: t.String({ minLength: 1, maxLength: 26 }),
  }),
  GetProgrammaticAccessCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CredentialsModel = {
  [k in keyof typeof CredentialsModel]: UnwrapSchema<(typeof CredentialsModel)[k]>
}
