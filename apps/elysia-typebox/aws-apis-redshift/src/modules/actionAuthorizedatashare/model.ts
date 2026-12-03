import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizedatashareModel = {
  GET_AuthorizeDataShareQuery: t.Object({
    DataShareArn: t.String({ maxLength: 2147483647 }),
    ConsumerIdentifier: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('AuthorizeDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_AuthorizeDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeDataShareQuery: t.Object({
    Action: t.Literal('AuthorizeDataShare'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_AuthorizeDataShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizedatashareModel = {
  [k in keyof typeof ActionAuthorizedatashareModel]: UnwrapSchema<
    (typeof ActionAuthorizedatashareModel)[k]
  >
}
