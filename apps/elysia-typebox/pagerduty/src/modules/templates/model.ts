import { t, type UnwrapSchema } from 'elysia'
import {
  EditableTemplateSchema,
  PaginationSchema,
  StatusUpdateTemplateInputSchema,
  TemplateSchema,
} from '../../components/schemas'

export const TemplatesModel = {
  getTemplatesQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
    template_type: t.Optional(t.String({ default: 'status_update' })),
    sort_by: t.Optional(
      t.UnionEnum(
        ['name', 'name:asc', 'name:desc', 'created_at', 'created_at:asc', 'created_at:desc'],
        { default: 'created_at:asc' },
      ),
    ),
  }),
  getTemplatesResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ templates: t.Array(TemplateSchema) }),
  ]),
  getTemplatesResponse400: t.Unknown(),
  getTemplatesResponse402: t.Unknown(),
  getTemplatesResponse403: t.Unknown(),
  getTemplatesResponse500: t.Unknown(),
  createTemplateBody: t.Object({ template: EditableTemplateSchema }),
  createTemplateResponse201: t.Object({ template: TemplateSchema }),
  createTemplateResponse400: t.Unknown(),
  createTemplateResponse402: t.Unknown(),
  createTemplateResponse403: t.Unknown(),
  createTemplateResponse500: t.Unknown(),
  getTemplateParams: t.Object({ id: t.String() }),
  getTemplateResponse200: t.Object({ template: TemplateSchema }),
  getTemplateResponse400: t.Unknown(),
  getTemplateResponse402: t.Unknown(),
  getTemplateResponse403: t.Unknown(),
  getTemplateResponse404: t.Unknown(),
  getTemplateResponse500: t.Unknown(),
  updateTemplateParams: t.Object({ id: t.String() }),
  updateTemplateBody: t.Object({ template: EditableTemplateSchema }),
  updateTemplateResponse200: t.Object({ template: TemplateSchema }),
  updateTemplateResponse400: t.Unknown(),
  updateTemplateResponse402: t.Unknown(),
  updateTemplateResponse403: t.Unknown(),
  updateTemplateResponse404: t.Unknown(),
  updateTemplateResponse500: t.Unknown(),
  deleteTemplateParams: t.Object({ id: t.String() }),
  deleteTemplateResponse400: t.Unknown(),
  deleteTemplateResponse402: t.Unknown(),
  deleteTemplateResponse403: t.Unknown(),
  deleteTemplateResponse404: t.Unknown(),
  deleteTemplateResponse500: t.Unknown(),
  renderTemplateParams: t.Object({ id: t.String() }),
  renderTemplateBody: StatusUpdateTemplateInputSchema,
  renderTemplateResponse400: t.Unknown(),
  renderTemplateResponse402: t.Unknown(),
  renderTemplateResponse403: t.Unknown(),
  renderTemplateResponse404: t.Unknown(),
  renderTemplateResponse500: t.Unknown(),
  getTemplateFieldsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getTemplateFieldsResponse200: t.Object({
    fields: t.Array(
      t.Object(
        {
          data_type: t.Optional(
            t.UnionEnum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'], {
              description: 'The kind of data the template field is allowed to contain.',
              default: undefined,
            }),
          ),
          default_value: t.Optional(
            t.Union([
              t.String({ description: 'The default value of the template field.' }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({ description: 'A short description of the template field.' }),
              t.Null(),
            ]),
          ),
          domain_name: t.Optional(
            t.Object({
              order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              summary: t.Optional(t.String()),
            }),
          ),
          example: t.Optional(
            t.Union([
              t.String({ description: 'An example value for the template field.' }),
              t.Null(),
            ]),
          ),
          keyword: t.Optional(t.Union([t.String(), t.Null()])),
          summary: t.Optional(t.String({ description: 'A short summary of the template field.' })),
          type: t.Optional(
            t.UnionEnum(['standard_field', 'custom_field'], {
              description: 'The type of template field.',
              default: undefined,
            }),
          ),
        },
        { title: 'Field' },
      ),
    ),
  }),
  getTemplateFieldsResponse400: t.Unknown(),
  getTemplateFieldsResponse402: t.Unknown(),
  getTemplateFieldsResponse403: t.Unknown(),
  getTemplateFieldsResponse500: t.Unknown(),
} as const

export type TemplatesModel = {
  [k in keyof typeof TemplatesModel]: UnwrapSchema<(typeof TemplatesModel)[k]>
}
