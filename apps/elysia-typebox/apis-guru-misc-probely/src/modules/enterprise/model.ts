import { t, type UnwrapSchema } from 'elysia'
import { TokenSchema, TokenBodySchema, TtlSchema } from '../../components/schemas'

export const EnterpriseModel = {
  postEnterpriseAuthObtainResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postEnterpriseAuthObtainResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postEnterpriseAuthObtainResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postEnterpriseAuthRefreshBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postEnterpriseAuthRefreshResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postEnterpriseAuthRefreshResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postEnterpriseAuthRefreshResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postEnterpriseAuthRevokeBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postEnterpriseAuthRevokeResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postEnterpriseAuthRevokeResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postEnterpriseAuthRevokeResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postEnterpriseAuthVerifyBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postEnterpriseAuthVerifyResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postEnterpriseAuthVerifyResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postEnterpriseAuthVerifyResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
} as const

export type EnterpriseModel = {
  [k in keyof typeof EnterpriseModel]: UnwrapSchema<(typeof EnterpriseModel)[k]>
}
