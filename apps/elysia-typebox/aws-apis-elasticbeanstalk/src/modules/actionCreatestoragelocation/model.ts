import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatestoragelocationModel = {
  GET_CreateStorageLocationQuery: t.Object({
    Action: t.Literal('CreateStorageLocation'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateStorageLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateStorageLocationQuery: t.Object({
    Action: t.Literal('CreateStorageLocation'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateStorageLocationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatestoragelocationModel = {
  [k in keyof typeof ActionCreatestoragelocationModel]: UnwrapSchema<
    (typeof ActionCreatestoragelocationModel)[k]
  >
}
