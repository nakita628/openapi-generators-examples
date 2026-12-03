import { Type, type Static } from 'typebox'

export const BodyCreateSchema = Type.Object({ file: Type.String() }, { ref: 'Body_create' })

export type BodyCreate = Static<typeof BodyCreateSchema>

export const BoundingBoxSchema = Type.Object(
  {
    height: Type.Number({ minimum: 1 }),
    width: Type.Number({ minimum: 1 }),
    x: Type.Number({ minimum: 0 }),
    y: Type.Number({ minimum: 0 }),
  },
  { ref: 'BoundingBox' },
)

export type BoundingBox = Static<typeof BoundingBoxSchema>

export const CheckBoxFieldSchema = Type.Object(
  {
    bbox: BoundingBoxSchema,
    eval: Type.Optional(
      Type.Union([Type.Boolean(), Type.String({ minLength: 1 })], { default: true }),
    ),
    name: Type.String({ minLength: 1 }),
    page: Type.Integer({ minimum: 0 }),
    required: Type.Optional(Type.Boolean({ default: true })),
    type: Type.Literal('check'),
  },
  { ref: 'CheckBoxField' },
)

export type CheckBoxField = Static<typeof CheckBoxFieldSchema>

export const FormatSchema = Type.Union(
  [
    Type.Literal('a0'),
    Type.Literal('a1'),
    Type.Literal('a2'),
    Type.Literal('a3'),
    Type.Literal('a4'),
    Type.Literal('a5'),
    Type.Literal('a6'),
  ],
  { ref: 'Format', description: 'An enumeration.' },
)

export type Format = Static<typeof FormatSchema>

export const OrientationSchema = Type.Union([Type.Literal('landscape'), Type.Literal('portrait')], {
  ref: 'Orientation',
  description: 'An enumeration.',
})

export type Orientation = Static<typeof OrientationSchema>

export const CreateOrUpdateTemplateRequestSchema = Type.Object(
  {
    components: Type.Array(Type.Object({})),
    css: Type.String(),
    footer_html: Type.Optional(Type.String()),
    format: FormatSchema,
    header_html: Type.Optional(Type.String()),
    name: Type.String(),
    orientation: OrientationSchema,
    preview_payload: Type.Object({}),
    template_html: Type.String(),
  },
  { ref: 'CreateOrUpdateTemplateRequest' },
)

export type CreateOrUpdateTemplateRequest = Static<typeof CreateOrUpdateTemplateRequestSchema>

export const FontSchema = Type.Union(
  [Type.Literal('courier'), Type.Literal('helvetica'), Type.Literal('times_roman')],
  { ref: 'Font', description: 'An enumeration.' },
)

export type Font = Static<typeof FontSchema>

export const HorizontalAlignSchema = Type.Union(
  [Type.Literal('L'), Type.Literal('C'), Type.Literal('R')],
  { ref: 'HorizontalAlign', description: 'An enumeration.' },
)

export type HorizontalAlign = Static<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = Type.Union(
  [Type.Literal('T'), Type.Literal('C'), Type.Literal('B')],
  { ref: 'VerticalAlign', description: 'An enumeration.' },
)

export type VerticalAlign = Static<typeof VerticalAlignSchema>

export const DateFieldSchema = Type.Object(
  {
    bbox: BoundingBoxSchema,
    cell_count: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    cell_offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    cells: Type.Optional(Type.Boolean({ default: false })),
    color: Type.Optional(Type.String({ default: 'black' })),
    font: Type.Optional(Type.Intersect([FontSchema], { default: 'helvetica' })),
    font_size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10 })),
    format: Type.String(),
    h_align: Type.Optional(Type.Intersect([HorizontalAlignSchema], { default: 'L' })),
    locale: Type.Optional(Type.String({ minLength: 5, maxLength: 5, default: 'en_US' })),
    name: Type.String({ minLength: 1 }),
    page: Type.Integer({ minimum: 0 }),
    required: Type.Optional(Type.Boolean({ default: true })),
    type: Type.Literal('date'),
    v_align: Type.Optional(Type.Intersect([VerticalAlignSchema], { default: 'B' })),
  },
  { ref: 'DateField' },
)

export type DateField = Static<typeof DateFieldSchema>

export const DesignerTemplateSchema = Type.Object(
  {
    components: Type.Array(Type.Object({})),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    css: Type.String(),
    footer_html: Type.Optional(Type.String()),
    format: FormatSchema,
    header_html: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.String(),
    orientation: OrientationSchema,
    preview_payload: Type.Object({}),
    template_html: Type.String(),
  },
  { ref: 'DesignerTemplate' },
)

export type DesignerTemplate = Static<typeof DesignerTemplateSchema>

export const FillTemplateRequestSchema = Type.Object(
  { data: Type.Optional(Type.Object({}, { default: {} })) },
  { ref: 'FillTemplateRequest' },
)

export type FillTemplateRequest = Static<typeof FillTemplateRequestSchema>

export const GeneratePDFPayloadSchema = Type.Object(
  { data: Type.Object({}) },
  { ref: 'GeneratePDFPayload' },
)

export type GeneratePDFPayload = Static<typeof GeneratePDFPayloadSchema>

export const ImageAnchorSchema = Type.Union(
  [
    Type.Literal('nw'),
    Type.Literal('n'),
    Type.Literal('ne'),
    Type.Literal('w'),
    Type.Literal('c'),
    Type.Literal('e'),
    Type.Literal('sw'),
    Type.Literal('s'),
  ],
  { ref: 'ImageAnchor', description: 'An enumeration.' },
)

export type ImageAnchor = Static<typeof ImageAnchorSchema>

export const ImageFieldSchema = Type.Object(
  {
    anchor: Type.Optional(Type.Intersect([ImageAnchorSchema], { default: 'c' })),
    bbox: BoundingBoxSchema,
    name: Type.String({ minLength: 1 }),
    page: Type.Integer({ minimum: 0 }),
    required: Type.Optional(Type.Boolean({ default: true })),
    type: Type.Optional(Type.Literal('image', { default: 'image' })),
  },
  { ref: 'ImageField' },
)

export type ImageField = Static<typeof ImageFieldSchema>

export const PreviewModelSchema = Type.Object(
  {
    css: Type.String(),
    data: Type.Object({}),
    footer_html: Type.Optional(Type.String()),
    header_html: Type.Optional(Type.String()),
    template_html: Type.String(),
  },
  { ref: 'PreviewModel' },
)

export type PreviewModel = Static<typeof PreviewModelSchema>

export const PreviewResponseSchema = Type.Object(
  { html: Type.String() },
  { ref: 'PreviewResponse' },
)

export type PreviewResponse = Static<typeof PreviewResponseSchema>

export const ResponseErrorSchema = Type.Object({ message: Type.String() }, { ref: 'ResponseError' })

export type ResponseError = Static<typeof ResponseErrorSchema>

export const ResponseOkDesignerTemplateSchema = Type.Object(
  { results: DesignerTemplateSchema },
  { ref: 'ResponseOk_DesignerTemplate_' },
)

export type ResponseOkDesignerTemplate = Static<typeof ResponseOkDesignerTemplateSchema>

export const ResponseOkHttpUrlSchema = Type.Object(
  { results: Type.String({ format: 'uri', minLength: 1, maxLength: 2083 }) },
  { ref: 'ResponseOk_HttpUrl_' },
)

export type ResponseOkHttpUrl = Static<typeof ResponseOkHttpUrlSchema>

export const TextFieldSchema = Type.Object(
  {
    bbox: BoundingBoxSchema,
    cell_count: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    cell_offset: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
    cells: Type.Optional(Type.Boolean({ default: false })),
    color: Type.Optional(Type.String({ default: 'black' })),
    font: Type.Optional(Type.Intersect([FontSchema], { default: 'helvetica' })),
    font_size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, default: 10 })),
    h_align: Type.Optional(Type.Intersect([HorizontalAlignSchema], { default: 'L' })),
    name: Type.String({ minLength: 1 }),
    page: Type.Integer({ minimum: 0 }),
    required: Type.Optional(Type.Boolean({ default: true })),
    type: Type.Literal('text'),
    v_align: Type.Optional(Type.Intersect([VerticalAlignSchema], { default: 'B' })),
  },
  { ref: 'TextField' },
)

export type TextField = Static<typeof TextFieldSchema>

export const TemplateSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    fields: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([DateFieldSchema, Type.Object({ type: Type.Literal('date') })]),
          Type.Intersect([TextFieldSchema, Type.Object({ type: Type.Literal('text') })]),
          Type.Intersect([ImageFieldSchema, Type.Object({ type: Type.Literal('image') })]),
          Type.Intersect([CheckBoxFieldSchema, Type.Object({ type: Type.Literal('check') })]),
        ]),
        { default: [] },
      ),
    ),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    pages: Type.Integer({ exclusiveMinimum: 0 }),
    size_bytes: Type.Optional(Type.Integer()),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = Type.Object(
  { results: Type.Array(TemplateSchema) },
  { ref: 'ResponseOk_List_apps.api.routes_templates.Template__' },
)

export type ResponseOkListAppsApiRoutesTemplatesTemplate = Static<
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema
>

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = Type.Object(
  { results: Type.Array(DesignerTemplateSchema) },
  { ref: 'ResponseOk_List_fillr.entities.designer_template.DesignerTemplate__' },
)

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate = Static<
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema
>

export const ResponseOkNoneTypeSchema = Type.Object(
  { results: Type.Union([Type.Any(), Type.Null()]) },
  { ref: 'ResponseOk_NoneType_' },
)

export type ResponseOkNoneType = Static<typeof ResponseOkNoneTypeSchema>

export const ResponseOkPreviewResponseSchema = Type.Object(
  { results: PreviewResponseSchema },
  { ref: 'ResponseOk_PreviewResponse_' },
)

export type ResponseOkPreviewResponse = Static<typeof ResponseOkPreviewResponseSchema>

export const ResponseOkTemplateSchema = Type.Object(
  { results: TemplateSchema },
  { ref: 'ResponseOk_Template_' },
)

export type ResponseOkTemplate = Static<typeof ResponseOkTemplateSchema>

export const UpdateTemplateRequestSchema = Type.Object(
  {
    fields: Type.Array(
      Type.Union([
        Type.Intersect([DateFieldSchema, Type.Object({ type: Type.Literal('date') })]),
        Type.Intersect([TextFieldSchema, Type.Object({ type: Type.Literal('text') })]),
        Type.Intersect([ImageFieldSchema, Type.Object({ type: Type.Literal('image') })]),
        Type.Intersect([CheckBoxFieldSchema, Type.Object({ type: Type.Literal('check') })]),
      ]),
    ),
    name: Type.Optional(Type.String()),
  },
  { ref: 'UpdateTemplateRequest' },
)

export type UpdateTemplateRequest = Static<typeof UpdateTemplateRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
