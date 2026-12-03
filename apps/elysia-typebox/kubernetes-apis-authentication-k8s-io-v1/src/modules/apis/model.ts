import { t, type UnwrapSchema } from 'elysia'

export const ApisModel = {
  createAuthenticationV1SelfSubjectReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
  createAuthenticationV1TokenReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
} as const

export type ApisModel = { [k in keyof typeof ApisModel]: UnwrapSchema<(typeof ApisModel)[k]> }
