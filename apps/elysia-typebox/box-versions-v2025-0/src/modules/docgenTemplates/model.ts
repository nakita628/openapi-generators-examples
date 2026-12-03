import { t, type UnwrapSchema } from 'elysia'

export const DocgenTemplatesModel = {
  getDocgenTemplatesV20250Query: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocgenTemplatesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  postDocgenTemplatesV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getDocgenTemplatesIdV20250Params: t.Object({ template_id: t.String() }),
  getDocgenTemplatesIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  deleteDocgenTemplatesIdV20250Params: t.Object({ template_id: t.String() }),
  deleteDocgenTemplatesIdV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
  getDocgenTemplatesIdTagsV20250Params: t.Object({ template_id: t.String() }),
  getDocgenTemplatesIdTagsV20250Query: t.Object({
    template_version_id: t.Optional(t.String()),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  getDocgenTemplatesIdTagsV20250Headers: t.Object({ 'box-version': t.Literal('2025.0') }),
} as const

export type DocgenTemplatesModel = {
  [k in keyof typeof DocgenTemplatesModel]: UnwrapSchema<(typeof DocgenTemplatesModel)[k]>
}
