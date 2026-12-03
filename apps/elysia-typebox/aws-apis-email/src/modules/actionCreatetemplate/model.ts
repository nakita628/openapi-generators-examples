import { t, type UnwrapSchema } from 'elysia'
import {
  HtmlPartSchema,
  SubjectPartSchema,
  TemplateNameSchema,
  TextPartSchema,
} from '../../components/schemas'

export const ActionCreatetemplateModel = {
  GET_CreateTemplateQuery: t.Object({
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
    Action: t.Literal('CreateTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTemplateQuery: t.Object({
    Action: t.Literal('CreateTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetemplateModel = {
  [k in keyof typeof ActionCreatetemplateModel]: UnwrapSchema<(typeof ActionCreatetemplateModel)[k]>
}
