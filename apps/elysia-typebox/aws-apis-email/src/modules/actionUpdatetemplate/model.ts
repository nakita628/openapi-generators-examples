import { t, type UnwrapSchema } from 'elysia'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../../components/schemas'

export const ActionUpdatetemplateModel = {
  GET_UpdateTemplateQuery: t.Object({
    Template: t.ObjectString(
      {
        TemplateName: t.Intersect([TemplateNameSchema, t.Unknown()]),
        SubjectPart: t.Optional(t.Intersect([SubjectPartSchema, t.Unknown()])),
        TextPart: t.Optional(t.Intersect([TextPartSchema, t.Unknown()])),
        HtmlPart: t.Optional(t.Intersect([HtmlPartSchema, t.Unknown()])),
      },
      {
        description:
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
      },
    ),
    Action: t.Literal('UpdateTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateTemplateQuery: t.Object({
    Action: t.Literal('UpdateTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatetemplateModel = {
  [k in keyof typeof ActionUpdatetemplateModel]: UnwrapSchema<(typeof ActionUpdatetemplateModel)[k]>
}
