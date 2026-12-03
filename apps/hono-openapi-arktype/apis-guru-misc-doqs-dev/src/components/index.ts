import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BodyCreateSchema = type({ file: 'File' }).configure({ ref: 'Body_create' })

export type BodyCreate = typeof BodyCreateSchema.infer

export const BoundingBoxSchema = type({
  height: 'number >= 1',
  width: 'number >= 1',
  x: 'number >= 0',
  y: 'number >= 0',
}).configure({ ref: 'BoundingBox' })

export type BoundingBox = typeof BoundingBoxSchema.infer

export const CheckBoxFieldSchema = type({
  bbox: BoundingBoxSchema,
  'eval?': type('boolean').or(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number.integer >= 0',
  'required?': 'boolean',
  type: "'check'",
}).configure({ ref: 'CheckBoxField' })

export type CheckBoxField = typeof CheckBoxFieldSchema.infer

export const FormatSchema = type("'a0' | 'a1' | 'a2' | 'a3' | 'a4' | 'a5' | 'a6'")
  .describe('An enumeration.')
  .configure({ ref: 'Format' })

export type Format = typeof FormatSchema.infer

export const OrientationSchema = type("'landscape' | 'portrait'")
  .describe('An enumeration.')
  .configure({ ref: 'Orientation' })

export type Orientation = typeof OrientationSchema.infer

export const CreateOrUpdateTemplateRequestSchema = type({
  components: type(type({})).array(),
  css: 'string',
  'footer_html?': 'string',
  format: FormatSchema,
  'header_html?': 'string',
  name: 'string',
  orientation: OrientationSchema,
  preview_payload: type({}),
  template_html: 'string',
}).configure({ ref: 'CreateOrUpdateTemplateRequest' })

export type CreateOrUpdateTemplateRequest = typeof CreateOrUpdateTemplateRequestSchema.infer

export const FontSchema = type("'courier' | 'helvetica' | 'times_roman'")
  .describe('An enumeration.')
  .configure({ ref: 'Font' })

export type Font = typeof FontSchema.infer

export const HorizontalAlignSchema = type("'L' | 'C' | 'R'")
  .describe('An enumeration.')
  .configure({ ref: 'HorizontalAlign' })

export type HorizontalAlign = typeof HorizontalAlignSchema.infer

export const VerticalAlignSchema = type("'T' | 'C' | 'B'")
  .describe('An enumeration.')
  .configure({ ref: 'VerticalAlign' })

export type VerticalAlign = typeof VerticalAlignSchema.infer

export const DateFieldSchema = type({
  bbox: BoundingBoxSchema,
  'cell_count?': 'number.integer >= 0',
  'cell_offset?': 'number.integer >= 0',
  'cells?': 'boolean',
  'color?': 'string',
  'font?': FontSchema,
  'font_size?': 'number.integer > 0',
  format: 'string',
  'h_align?': HorizontalAlignSchema,
  'locale?': type('string').narrow(
    (data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'),
  ),
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number.integer >= 0',
  'required?': 'boolean',
  type: "'date'",
  'v_align?': VerticalAlignSchema,
}).configure({ ref: 'DateField' })

export type DateField = typeof DateFieldSchema.infer

export const DesignerTemplateSchema = type({
  components: type(type({})).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  css: 'string',
  'footer_html?': 'string',
  format: FormatSchema,
  'header_html?': 'string',
  'id?': 'string',
  name: 'string',
  orientation: OrientationSchema,
  preview_payload: type({}),
  template_html: 'string',
}).configure({ ref: 'DesignerTemplate' })

export type DesignerTemplate = typeof DesignerTemplateSchema.infer

export const FillTemplateRequestSchema = type({ 'data?': type({}) }).configure({
  ref: 'FillTemplateRequest',
})

export type FillTemplateRequest = typeof FillTemplateRequestSchema.infer

export const GeneratePDFPayloadSchema = type({ data: type({}) }).configure({
  ref: 'GeneratePDFPayload',
})

export type GeneratePDFPayload = typeof GeneratePDFPayloadSchema.infer

export const ImageAnchorSchema = type("'nw' | 'n' | 'ne' | 'w' | 'c' | 'e' | 'sw' | 's'")
  .describe('An enumeration.')
  .configure({ ref: 'ImageAnchor' })

export type ImageAnchor = typeof ImageAnchorSchema.infer

export const ImageFieldSchema = type({
  'anchor?': ImageAnchorSchema,
  bbox: BoundingBoxSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number.integer >= 0',
  'required?': 'boolean',
  'type?': "'image'",
}).configure({ ref: 'ImageField' })

export type ImageField = typeof ImageFieldSchema.infer

export const PreviewModelSchema = type({
  css: 'string',
  data: type({}),
  'footer_html?': 'string',
  'header_html?': 'string',
  template_html: 'string',
}).configure({ ref: 'PreviewModel' })

export type PreviewModel = typeof PreviewModelSchema.infer

export const PreviewResponseSchema = type({ html: 'string' }).configure({ ref: 'PreviewResponse' })

export type PreviewResponse = typeof PreviewResponseSchema.infer

export const ResponseErrorSchema = type({ message: 'string' }).configure({ ref: 'ResponseError' })

export type ResponseError = typeof ResponseErrorSchema.infer

export const ResponseOkDesignerTemplateSchema = type({ results: DesignerTemplateSchema }).configure(
  { ref: 'ResponseOk_DesignerTemplate_' },
)

export type ResponseOkDesignerTemplate = typeof ResponseOkDesignerTemplateSchema.infer

export const ResponseOkHttpUrlSchema = type({
  results: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters')),
}).configure({ ref: 'ResponseOk_HttpUrl_' })

export type ResponseOkHttpUrl = typeof ResponseOkHttpUrlSchema.infer

export const TextFieldSchema = type({
  bbox: BoundingBoxSchema,
  'cell_count?': 'number.integer >= 0',
  'cell_offset?': 'number.integer >= 0',
  'cells?': 'boolean',
  'color?': 'string',
  'font?': FontSchema,
  'font_size?': 'number.integer > 0',
  'h_align?': HorizontalAlignSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  page: 'number.integer >= 0',
  'required?': 'boolean',
  type: "'text'",
  'v_align?': VerticalAlignSchema,
}).configure({ ref: 'TextField' })

export type TextField = typeof TextFieldSchema.infer

export const TemplateSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fields?': type(
    type(
      type(
        type(type(DateFieldSchema).and({ type: "'date'" })).or(
          type(TextFieldSchema).and({ type: "'text'" }),
        ),
      ).or(type(ImageFieldSchema).and({ type: "'image'" })),
    ).or(type(CheckBoxFieldSchema).and({ type: "'check'" })),
  ).array(),
  'id?': 'string',
  'name?': 'string',
  pages: 'number.integer > 0',
  'size_bytes?': 'number.integer',
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = type({
  results: type(TemplateSchema).array(),
}).configure({ ref: 'ResponseOk_List_apps.api.routes_templates.Template__' })

export type ResponseOkListAppsApiRoutesTemplatesTemplate =
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema.infer

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = type({
  results: type(DesignerTemplateSchema).array(),
}).configure({ ref: 'ResponseOk_List_fillr.entities.designer_template.DesignerTemplate__' })

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate =
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema.infer

export const ResponseOkNoneTypeSchema = type({ results: 'unknown | null' }).configure({
  ref: 'ResponseOk_NoneType_',
})

export type ResponseOkNoneType = typeof ResponseOkNoneTypeSchema.infer

export const ResponseOkPreviewResponseSchema = type({ results: PreviewResponseSchema }).configure({
  ref: 'ResponseOk_PreviewResponse_',
})

export type ResponseOkPreviewResponse = typeof ResponseOkPreviewResponseSchema.infer

export const ResponseOkTemplateSchema = type({ results: TemplateSchema }).configure({
  ref: 'ResponseOk_Template_',
})

export type ResponseOkTemplate = typeof ResponseOkTemplateSchema.infer

export const UpdateTemplateRequestSchema = type({
  fields: type(
    type(
      type(
        type(type(DateFieldSchema).and({ type: "'date'" })).or(
          type(TextFieldSchema).and({ type: "'text'" }),
        ),
      ).or(type(ImageFieldSchema).and({ type: "'image'" })),
    ).or(type(CheckBoxFieldSchema).and({ type: "'check'" })),
  ).array(),
  'name?': 'string',
}).configure({ ref: 'UpdateTemplateRequest' })

export type UpdateTemplateRequest = typeof UpdateTemplateRequestSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
