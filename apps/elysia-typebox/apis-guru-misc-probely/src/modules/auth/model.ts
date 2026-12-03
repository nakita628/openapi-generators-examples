import { t, type UnwrapSchema } from 'elysia'
import { TokenSchema, TokenBodySchema, TtlSchema } from '../../components/schemas'

export const AuthModel = {
  postAuthObtainResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postAuthObtainResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postAuthObtainResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postAuthRefreshBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postAuthRefreshResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postAuthRefreshResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postAuthRefreshResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postAuthRevokeBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postAuthRevokeResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postAuthRevokeResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postAuthRevokeResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
  postAuthVerifyBody: t.Object({ token: t.Optional(TokenBodySchema) }),
  postAuthVerifyResponse200: t.Object({
    token: t.Optional(TokenSchema),
    ttl: t.Optional(TtlSchema),
  }),
  postAuthVerifyResponse400: t.Object({
    '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
    non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
  }),
  postAuthVerifyResponse500: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Internal server error.' } },
  ),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
