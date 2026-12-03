import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccountauthorizationdetailsModel = {
  GET_GetAccountAuthorizationDetailsQuery: t.Object({
    Filter: t.Optional(
      t.Array(
        t.UnionEnum(['User', 'Role', 'Group', 'LocalManagedPolicy', 'AWSManagedPolicy'], {
          default: undefined,
        }),
      ),
    ),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    Action: t.Literal('GetAccountAuthorizationDetails'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_GetAccountAuthorizationDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccountAuthorizationDetailsQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('GetAccountAuthorizationDetails'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_GetAccountAuthorizationDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccountauthorizationdetailsModel = {
  [k in keyof typeof ActionGetaccountauthorizationdetailsModel]: UnwrapSchema<
    (typeof ActionGetaccountauthorizationdetailsModel)[k]
  >
}
