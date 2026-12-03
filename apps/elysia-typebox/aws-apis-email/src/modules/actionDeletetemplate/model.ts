import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetemplateModel = {
  GET_DeleteTemplateQuery: t.Object({
    TemplateName: t.String(),
    Action: t.Literal('DeleteTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTemplateQuery: t.Object({
    Action: t.Literal('DeleteTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetemplateModel = {
  [k in keyof typeof ActionDeletetemplateModel]: UnwrapSchema<(typeof ActionDeletetemplateModel)[k]>
}
