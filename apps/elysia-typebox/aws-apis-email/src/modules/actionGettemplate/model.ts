import { t, type UnwrapSchema } from 'elysia'

export const ActionGettemplateModel = {
  GET_GetTemplateQuery: t.Object({
    TemplateName: t.String(),
    Action: t.Literal('GetTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetTemplateQuery: t.Object({
    Action: t.Literal('GetTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGettemplateModel = {
  [k in keyof typeof ActionGettemplateModel]: UnwrapSchema<(typeof ActionGettemplateModel)[k]>
}
