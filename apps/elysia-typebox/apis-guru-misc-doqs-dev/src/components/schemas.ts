import { t } from 'elysia'

export const BodyCreateSchema = t.Object(
  { file: t.File({ title: 'File' }) },
  { title: 'Body_create' },
)

export const BoundingBoxSchema = t.Object(
  {
    height: t.Number({ minimum: 1, title: 'Height' }),
    width: t.Number({ minimum: 1, title: 'Width' }),
    x: t.Number({ minimum: 0, title: 'X' }),
    y: t.Number({ minimum: 0, title: 'Y' }),
  },
  { title: 'BoundingBox' },
)

export const CheckBoxFieldSchema = t.Object(
  {
    bbox: BoundingBoxSchema,
    eval: t.Optional(
      t.Union([t.Boolean(), t.String({ minLength: 1 })], { title: 'Eval', default: true }),
    ),
    name: t.String({ minLength: 1, title: 'Name' }),
    page: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page' }),
    required: t.Optional(t.Boolean({ title: 'Required', default: true })),
    type: t.Literal('check', { title: 'Type' }),
  },
  { title: 'CheckBoxField' },
)

export const FormatSchema = t.UnionEnum(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6'], {
  title: 'Format',
  description: 'An enumeration.',
  default: undefined,
})

export const OrientationSchema = t.UnionEnum(['landscape', 'portrait'], {
  title: 'Orientation',
  description: 'An enumeration.',
  default: undefined,
})

export const CreateOrUpdateTemplateRequestSchema = t.Object(
  {
    components: t.Array(t.Object({}), { title: 'Components' }),
    css: t.String({ title: 'Css' }),
    footer_html: t.Optional(t.String({ title: 'Footer Html' })),
    format: FormatSchema,
    header_html: t.Optional(t.String({ title: 'Header Html' })),
    name: t.String({ title: 'Name' }),
    orientation: OrientationSchema,
    preview_payload: t.Object({}, { title: 'Preview Payload' }),
    template_html: t.String({ title: 'Template Html' }),
  },
  { title: 'CreateOrUpdateTemplateRequest' },
)

export const FontSchema = t.UnionEnum(['courier', 'helvetica', 'times_roman'], {
  title: 'Font',
  description: 'An enumeration.',
  default: undefined,
})

export const HorizontalAlignSchema = t.UnionEnum(['L', 'C', 'R'], {
  title: 'HorizontalAlign',
  description: 'An enumeration.',
  default: undefined,
})

export const VerticalAlignSchema = t.UnionEnum(['T', 'C', 'B'], {
  title: 'VerticalAlign',
  description: 'An enumeration.',
  default: undefined,
})

export const DateFieldSchema = t.Object(
  {
    bbox: BoundingBoxSchema,
    cell_count: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Cell Count', default: 0 }),
    ),
    cell_offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Cell Offset', default: 0 }),
    ),
    cells: t.Optional(t.Boolean({ title: 'Cells', default: false })),
    color: t.Optional(t.String({ title: 'Color', default: 'black' })),
    font: t.Optional(FontSchema),
    font_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Font Size',
        default: 10,
      }),
    ),
    format: t.String({ title: 'Format' }),
    h_align: t.Optional(HorizontalAlignSchema),
    locale: t.Optional(t.String({ minLength: 5, maxLength: 5, title: 'Locale', default: 'en_US' })),
    name: t.String({ minLength: 1, title: 'Name' }),
    page: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page' }),
    required: t.Optional(t.Boolean({ title: 'Required', default: true })),
    type: t.Literal('date', { title: 'Type' }),
    v_align: t.Optional(VerticalAlignSchema),
  },
  { title: 'DateField' },
)

export const DesignerTemplateSchema = t.Object(
  {
    components: t.Array(t.Object({}), { title: 'Components' }),
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    css: t.String({ title: 'Css' }),
    footer_html: t.Optional(t.String({ title: 'Footer Html' })),
    format: FormatSchema,
    header_html: t.Optional(t.String({ title: 'Header Html' })),
    id: t.Optional(t.String({ title: 'Id' })),
    name: t.String({ title: 'Name' }),
    orientation: OrientationSchema,
    preview_payload: t.Object({}, { title: 'Preview Payload' }),
    template_html: t.String({ title: 'Template Html' }),
  },
  { title: 'DesignerTemplate' },
)

export const FillTemplateRequestSchema = t.Object(
  { data: t.Optional(t.Object({}, { title: 'Data', default: {} })) },
  { title: 'FillTemplateRequest' },
)

export const GeneratePDFPayloadSchema = t.Object(
  { data: t.Object({}, { title: 'Data' }) },
  { title: 'GeneratePDFPayload' },
)

export const ImageAnchorSchema = t.UnionEnum(['nw', 'n', 'ne', 'w', 'c', 'e', 'sw', 's'], {
  title: 'ImageAnchor',
  description: 'An enumeration.',
  default: undefined,
})

export const ImageFieldSchema = t.Object(
  {
    anchor: t.Optional(ImageAnchorSchema),
    bbox: BoundingBoxSchema,
    name: t.String({ minLength: 1, title: 'Name' }),
    page: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page' }),
    required: t.Optional(t.Boolean({ title: 'Required', default: true })),
    type: t.Optional(t.Literal('image', { title: 'Type', default: 'image' })),
  },
  { title: 'ImageField' },
)

export const PreviewModelSchema = t.Object(
  {
    css: t.String({ title: 'Css' }),
    data: t.Object({}, { title: 'Data' }),
    footer_html: t.Optional(t.String({ title: 'Footer Html' })),
    header_html: t.Optional(t.String({ title: 'Header Html' })),
    template_html: t.String({ title: 'Template Html' }),
  },
  { title: 'PreviewModel' },
)

export const PreviewResponseSchema = t.Object(
  { html: t.String({ title: 'Html' }) },
  { title: 'PreviewResponse' },
)

export const ResponseErrorSchema = t.Object(
  { message: t.String({ title: 'Message' }) },
  { title: 'ResponseError' },
)

export const ResponseOkDesignerTemplateSchema = t.Object(
  { results: DesignerTemplateSchema },
  { title: 'ResponseOk[DesignerTemplate]' },
)

export const ResponseOkHttpUrlSchema = t.Object(
  { results: t.String({ format: 'uri', minLength: 1, maxLength: 2083, title: 'Results' }) },
  { title: 'ResponseOk[HttpUrl]' },
)

export const TextFieldSchema = t.Object(
  {
    bbox: BoundingBoxSchema,
    cell_count: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Cell Count', default: 0 }),
    ),
    cell_offset: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Cell Offset', default: 0 }),
    ),
    cells: t.Optional(t.Boolean({ title: 'Cells', default: false })),
    color: t.Optional(t.String({ title: 'Color', default: 'black' })),
    font: t.Optional(FontSchema),
    font_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        title: 'Font Size',
        default: 10,
      }),
    ),
    h_align: t.Optional(HorizontalAlignSchema),
    name: t.String({ minLength: 1, title: 'Name' }),
    page: t.Integer({ minimum: 0, maximum: 9007199254740991, title: 'Page' }),
    required: t.Optional(t.Boolean({ title: 'Required', default: true })),
    type: t.Literal('text', { title: 'Type' }),
    v_align: t.Optional(VerticalAlignSchema),
  },
  { title: 'TextField' },
)

export const TemplateSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ title: 'Created At' })),
    fields: t.Optional(
      t.Array(t.Union([DateFieldSchema, TextFieldSchema, ImageFieldSchema, CheckBoxFieldSchema]), {
        title: 'Fields',
        default: [],
      }),
    ),
    id: t.Optional(t.String({ title: 'Id' })),
    name: t.Optional(t.String({ title: 'Name' })),
    pages: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, title: 'Pages' }),
    size_bytes: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Size Bytes' })),
  },
  { title: 'Template' },
)

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = t.Object(
  { results: t.Array(TemplateSchema, { title: 'Results' }) },
  { title: 'ResponseOk[List[apps.api.routes_templates.Template]]' },
)

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = t.Object(
  { results: t.Array(DesignerTemplateSchema, { title: 'Results' }) },
  { title: 'ResponseOk[List[fillr.entities.designer_template.DesignerTemplate]]' },
)

export const ResponseOkNoneTypeSchema = t.Object(
  { results: t.Unknown() },
  { title: 'ResponseOk[NoneType]' },
)

export const ResponseOkPreviewResponseSchema = t.Object(
  { results: PreviewResponseSchema },
  { title: 'ResponseOk[PreviewResponse]' },
)

export const ResponseOkTemplateSchema = t.Object(
  { results: TemplateSchema },
  { title: 'ResponseOk[Template]' },
)

export const UpdateTemplateRequestSchema = t.Object(
  {
    fields: t.Array(
      t.Union([DateFieldSchema, TextFieldSchema, ImageFieldSchema, CheckBoxFieldSchema]),
      { title: 'Fields' },
    ),
    name: t.Optional(t.String({ title: 'Name' })),
  },
  { title: 'UpdateTemplateRequest' },
)
