import * as v from 'valibot'

export const BodyCreateSchema = v.pipe(
  v.object({ file: v.file() }),
  v.metadata({ ref: 'Body_create' }),
)

export type BodyCreate = v.InferOutput<typeof BodyCreateSchema>

export const BoundingBoxSchema = v.pipe(
  v.object({
    height: v.pipe(v.number(), v.minValue(1)),
    width: v.pipe(v.number(), v.minValue(1)),
    x: v.pipe(v.number(), v.minValue(0)),
    y: v.pipe(v.number(), v.minValue(0)),
  }),
  v.metadata({ ref: 'BoundingBox' }),
)

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const CheckBoxFieldSchema = v.pipe(
  v.object({
    bbox: BoundingBoxSchema,
    eval: v.optional(v.union([v.boolean(), v.pipe(v.string(), v.minCodePoints(1))]), true),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    required: v.optional(v.boolean(), true),
    type: v.literal('check'),
  }),
  v.metadata({ ref: 'CheckBoxField' }),
)

export type CheckBoxField = v.InferOutput<typeof CheckBoxFieldSchema>

export const FormatSchema = v.pipe(
  v.pipe(v.picklist(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6']), v.description('An enumeration.')),
  v.metadata({ ref: 'Format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const OrientationSchema = v.pipe(
  v.pipe(v.picklist(['landscape', 'portrait']), v.description('An enumeration.')),
  v.metadata({ ref: 'Orientation' }),
)

export type Orientation = v.InferOutput<typeof OrientationSchema>

export const CreateOrUpdateTemplateRequestSchema = v.pipe(
  v.object({
    components: v.array(v.object({})),
    css: v.string(),
    footer_html: v.optional(v.string()),
    format: FormatSchema,
    header_html: v.optional(v.string()),
    name: v.string(),
    orientation: OrientationSchema,
    preview_payload: v.object({}),
    template_html: v.string(),
  }),
  v.metadata({ ref: 'CreateOrUpdateTemplateRequest' }),
)

export type CreateOrUpdateTemplateRequest = v.InferOutput<
  typeof CreateOrUpdateTemplateRequestSchema
>

export const FontSchema = v.pipe(
  v.pipe(v.picklist(['courier', 'helvetica', 'times_roman']), v.description('An enumeration.')),
  v.metadata({ ref: 'Font' }),
)

export type Font = v.InferOutput<typeof FontSchema>

export const HorizontalAlignSchema = v.pipe(
  v.pipe(v.picklist(['L', 'C', 'R']), v.description('An enumeration.')),
  v.metadata({ ref: 'HorizontalAlign' }),
)

export type HorizontalAlign = v.InferOutput<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = v.pipe(
  v.pipe(v.picklist(['T', 'C', 'B']), v.description('An enumeration.')),
  v.metadata({ ref: 'VerticalAlign' }),
)

export type VerticalAlign = v.InferOutput<typeof VerticalAlignSchema>

export const DateFieldSchema = v.pipe(
  v.object({
    bbox: BoundingBoxSchema,
    cell_count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    cell_offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    cells: v.optional(v.boolean(), false),
    color: v.optional(v.string(), 'black'),
    font: v.optional(FontSchema, 'helvetica'),
    font_size: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
    format: v.string(),
    h_align: v.optional(HorizontalAlignSchema, 'L'),
    locale: v.optional(v.pipe(v.string(), v.codePoints(5)), 'en_US'),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    required: v.optional(v.boolean(), true),
    type: v.literal('date'),
    v_align: v.optional(VerticalAlignSchema, 'B'),
  }),
  v.metadata({ ref: 'DateField' }),
)

export type DateField = v.InferOutput<typeof DateFieldSchema>

export const DesignerTemplateSchema = v.pipe(
  v.object({
    components: v.array(v.object({})),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    css: v.string(),
    footer_html: v.optional(v.string()),
    format: FormatSchema,
    header_html: v.optional(v.string()),
    id: v.optional(v.string()),
    name: v.string(),
    orientation: OrientationSchema,
    preview_payload: v.object({}),
    template_html: v.string(),
  }),
  v.metadata({ ref: 'DesignerTemplate' }),
)

export type DesignerTemplate = v.InferOutput<typeof DesignerTemplateSchema>

export const FillTemplateRequestSchema = v.pipe(
  v.object({ data: v.optional(v.object({}), {}) }),
  v.metadata({ ref: 'FillTemplateRequest' }),
)

export type FillTemplateRequest = v.InferOutput<typeof FillTemplateRequestSchema>

export const GeneratePDFPayloadSchema = v.pipe(
  v.object({ data: v.object({}) }),
  v.metadata({ ref: 'GeneratePDFPayload' }),
)

export type GeneratePDFPayload = v.InferOutput<typeof GeneratePDFPayloadSchema>

export const ImageAnchorSchema = v.pipe(
  v.pipe(v.picklist(['nw', 'n', 'ne', 'w', 'c', 'e', 'sw', 's']), v.description('An enumeration.')),
  v.metadata({ ref: 'ImageAnchor' }),
)

export type ImageAnchor = v.InferOutput<typeof ImageAnchorSchema>

export const ImageFieldSchema = v.pipe(
  v.object({
    anchor: v.optional(ImageAnchorSchema, 'c'),
    bbox: BoundingBoxSchema,
    name: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    required: v.optional(v.boolean(), true),
    type: v.optional(v.literal('image'), 'image'),
  }),
  v.metadata({ ref: 'ImageField' }),
)

export type ImageField = v.InferOutput<typeof ImageFieldSchema>

export const PreviewModelSchema = v.pipe(
  v.object({
    css: v.string(),
    data: v.object({}),
    footer_html: v.optional(v.string()),
    header_html: v.optional(v.string()),
    template_html: v.string(),
  }),
  v.metadata({ ref: 'PreviewModel' }),
)

export type PreviewModel = v.InferOutput<typeof PreviewModelSchema>

export const PreviewResponseSchema = v.pipe(
  v.object({ html: v.string() }),
  v.metadata({ ref: 'PreviewResponse' }),
)

export type PreviewResponse = v.InferOutput<typeof PreviewResponseSchema>

export const ResponseErrorSchema = v.pipe(
  v.object({ message: v.string() }),
  v.metadata({ ref: 'ResponseError' }),
)

export type ResponseError = v.InferOutput<typeof ResponseErrorSchema>

export const ResponseOkDesignerTemplateSchema = v.pipe(
  v.object({ results: DesignerTemplateSchema }),
  v.metadata({ ref: 'ResponseOk_DesignerTemplate_' }),
)

export type ResponseOkDesignerTemplate = v.InferOutput<typeof ResponseOkDesignerTemplateSchema>

export const ResponseOkHttpUrlSchema = v.pipe(
  v.object({ results: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)) }),
  v.metadata({ ref: 'ResponseOk_HttpUrl_' }),
)

export type ResponseOkHttpUrl = v.InferOutput<typeof ResponseOkHttpUrlSchema>

export const TextFieldSchema = v.pipe(
  v.object({
    bbox: BoundingBoxSchema,
    cell_count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    cell_offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
    cells: v.optional(v.boolean(), false),
    color: v.optional(v.string(), 'black'),
    font: v.optional(FontSchema, 'helvetica'),
    font_size: v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 10),
    h_align: v.optional(HorizontalAlignSchema, 'L'),
    name: v.pipe(v.string(), v.minCodePoints(1)),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    required: v.optional(v.boolean(), true),
    type: v.literal('text'),
    v_align: v.optional(VerticalAlignSchema, 'B'),
  }),
  v.metadata({ ref: 'TextField' }),
)

export type TextField = v.InferOutput<typeof TextFieldSchema>

export const TemplateSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fields: v.optional(
      v.array(
        v.union([
          v.intersect([DateFieldSchema, v.object({ type: v.literal('date') })]),
          v.intersect([TextFieldSchema, v.object({ type: v.literal('text') })]),
          v.intersect([ImageFieldSchema, v.object({ type: v.literal('image') })]),
          v.intersect([CheckBoxFieldSchema, v.object({ type: v.literal('check') })]),
        ]),
      ),
      [],
    ),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    pages: v.pipe(v.number(), v.integer(), v.gtValue(0)),
    size_bytes: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = v.pipe(
  v.object({ results: v.array(TemplateSchema) }),
  v.metadata({ ref: 'ResponseOk_List_apps.api.routes_templates.Template__' }),
)

export type ResponseOkListAppsApiRoutesTemplatesTemplate = v.InferOutput<
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema
>

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = v.pipe(
  v.object({ results: v.array(DesignerTemplateSchema) }),
  v.metadata({ ref: 'ResponseOk_List_fillr.entities.designer_template.DesignerTemplate__' }),
)

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate = v.InferOutput<
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema
>

export const ResponseOkNoneTypeSchema = v.pipe(
  v.object({ results: v.nullable(v.any()) }),
  v.metadata({ ref: 'ResponseOk_NoneType_' }),
)

export type ResponseOkNoneType = v.InferOutput<typeof ResponseOkNoneTypeSchema>

export const ResponseOkPreviewResponseSchema = v.pipe(
  v.object({ results: PreviewResponseSchema }),
  v.metadata({ ref: 'ResponseOk_PreviewResponse_' }),
)

export type ResponseOkPreviewResponse = v.InferOutput<typeof ResponseOkPreviewResponseSchema>

export const ResponseOkTemplateSchema = v.pipe(
  v.object({ results: TemplateSchema }),
  v.metadata({ ref: 'ResponseOk_Template_' }),
)

export type ResponseOkTemplate = v.InferOutput<typeof ResponseOkTemplateSchema>

export const UpdateTemplateRequestSchema = v.pipe(
  v.object({
    fields: v.array(
      v.union([
        v.intersect([DateFieldSchema, v.object({ type: v.literal('date') })]),
        v.intersect([TextFieldSchema, v.object({ type: v.literal('text') })]),
        v.intersect([ImageFieldSchema, v.object({ type: v.literal('image') })]),
        v.intersect([CheckBoxFieldSchema, v.object({ type: v.literal('check') })]),
      ]),
    ),
    name: v.optional(v.string()),
  }),
  v.metadata({ ref: 'UpdateTemplateRequest' }),
)

export type UpdateTemplateRequest = v.InferOutput<typeof UpdateTemplateRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
