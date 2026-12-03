import { t, type UnwrapSchema } from 'elysia'

export const ValidateModel = {
  PostJobValidateRequestQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostJobValidateRequestHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type ValidateModel = {
  [k in keyof typeof ValidateModel]: UnwrapSchema<(typeof ValidateModel)[k]>
}
