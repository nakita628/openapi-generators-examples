import { t, type UnwrapSchema } from 'elysia'

export const ActionListtemplatesModel = {
  GET_ListTemplatesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxItems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListTemplates'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListTemplatesQuery: t.Object({
    Action: t.Literal('ListTemplates'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListtemplatesModel = {
  [k in keyof typeof ActionListtemplatesModel]: UnwrapSchema<(typeof ActionListtemplatesModel)[k]>
}
