import { t, type UnwrapSchema } from 'elysia'

export const ActionTestrendertemplateModel = {
  GET_TestRenderTemplateQuery: t.Object({
    TemplateName: t.String(),
    TemplateData: t.String({ maxLength: 262144 }),
    Action: t.Literal('TestRenderTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_TestRenderTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TestRenderTemplateQuery: t.Object({
    Action: t.Literal('TestRenderTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_TestRenderTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTestrendertemplateModel = {
  [k in keyof typeof ActionTestrendertemplateModel]: UnwrapSchema<
    (typeof ActionTestrendertemplateModel)[k]
  >
}
