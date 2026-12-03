import { t, type UnwrapSchema } from 'elysia'

export const ActionListattachedgrouppoliciesModel = {
  GET_ListAttachedGroupPoliciesQuery: t.Object({
    GroupName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    PathPrefix: t.Optional(
      t.String({ pattern: '((/[A-Za-z0-9\\.,\\+@=_-]+)*)/', minLength: 1, maxLength: 512 }),
    ),
    Marker: t.Optional(t.String({ pattern: '[\\u0020-\\u00FF]+', minLength: 1, maxLength: 320 })),
    MaxItems: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    Action: t.Literal('ListAttachedGroupPolicies'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_ListAttachedGroupPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListAttachedGroupPoliciesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('ListAttachedGroupPolicies'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_ListAttachedGroupPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListattachedgrouppoliciesModel = {
  [k in keyof typeof ActionListattachedgrouppoliciesModel]: UnwrapSchema<
    (typeof ActionListattachedgrouppoliciesModel)[k]
  >
}
