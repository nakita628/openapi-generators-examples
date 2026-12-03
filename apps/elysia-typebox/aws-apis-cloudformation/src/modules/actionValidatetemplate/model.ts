import { t, type UnwrapSchema } from 'elysia'

export const ActionValidatetemplateModel = {
  GET_ValidateTemplateQuery: t.Object({
    TemplateBody: t.Optional(t.String({ minLength: 1 })),
    TemplateURL: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    Action: t.Literal('ValidateTemplate'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_ValidateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ValidateTemplateQuery: t.Object({
    Action: t.Literal('ValidateTemplate'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_ValidateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionValidatetemplateModel = {
  [k in keyof typeof ActionValidatetemplateModel]: UnwrapSchema<
    (typeof ActionValidatetemplateModel)[k]
  >
}
