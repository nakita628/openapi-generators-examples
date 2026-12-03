import { t, type UnwrapSchema } from 'elysia'

export const ApisModel = {
  createAuthorizationV1NamespacedLocalSubjectAccessReviewParams: t.Object({
    namespace: t.String(),
  }),
  createAuthorizationV1NamespacedLocalSubjectAccessReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
  createAuthorizationV1SelfSubjectAccessReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
  createAuthorizationV1SelfSubjectRulesReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
  createAuthorizationV1SubjectAccessReviewQuery: t.Object({
    dryRun: t.Optional(t.String()),
    fieldManager: t.Optional(t.String()),
    fieldValidation: t.Optional(t.String()),
    pretty: t.Optional(t.String()),
  }),
} as const

export type ApisModel = { [k in keyof typeof ApisModel]: UnwrapSchema<(typeof ApisModel)[k]> }
