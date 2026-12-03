import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BodyCreateSchema = v.object({ file: v.file() })

export type BodyCreate = v.InferOutput<typeof BodyCreateSchema>

export const BoundingBoxSchema = v.object({
  height: v.pipe(v.number(), v.minValue(1)),
  width: v.pipe(v.number(), v.minValue(1)),
  x: v.pipe(v.number(), v.minValue(0)),
  y: v.pipe(v.number(), v.minValue(0)),
})

export type BoundingBox = v.InferOutput<typeof BoundingBoxSchema>

export const CheckBoxFieldSchema = v.object({
  bbox: BoundingBoxSchema,
  eval: v.optional(v.union([v.boolean(), v.pipe(v.string(), v.minCodePoints(1))]), true),
  name: v.pipe(v.string(), v.minCodePoints(1)),
  page: v.pipe(v.number(), v.integer(), v.minValue(0)),
  required: v.optional(v.boolean(), true),
  type: v.literal('check'),
})

export type CheckBoxField = v.InferOutput<typeof CheckBoxFieldSchema>

export const FormatSchema = v.pipe(
  v.picklist(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6']),
  v.description('An enumeration.'),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const OrientationSchema = v.pipe(
  v.picklist(['landscape', 'portrait']),
  v.description('An enumeration.'),
)

export type Orientation = v.InferOutput<typeof OrientationSchema>

export const CreateOrUpdateTemplateRequestSchema = v.object({
  components: v.array(v.object({})),
  css: v.string(),
  footer_html: v.optional(v.string()),
  format: FormatSchema,
  header_html: v.optional(v.string()),
  name: v.string(),
  orientation: OrientationSchema,
  preview_payload: v.object({}),
  template_html: v.string(),
})

export type CreateOrUpdateTemplateRequest = v.InferOutput<
  typeof CreateOrUpdateTemplateRequestSchema
>

export const FontSchema = v.pipe(
  v.picklist(['courier', 'helvetica', 'times_roman']),
  v.description('An enumeration.'),
)

export type Font = v.InferOutput<typeof FontSchema>

export const HorizontalAlignSchema = v.pipe(
  v.picklist(['L', 'C', 'R']),
  v.description('An enumeration.'),
)

export type HorizontalAlign = v.InferOutput<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = v.pipe(
  v.picklist(['T', 'C', 'B']),
  v.description('An enumeration.'),
)

export type VerticalAlign = v.InferOutput<typeof VerticalAlignSchema>

export const DateFieldSchema = v.object({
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
})

export type DateField = v.InferOutput<typeof DateFieldSchema>

export const DesignerTemplateSchema = v.object({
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
})

export type DesignerTemplate = v.InferOutput<typeof DesignerTemplateSchema>

export const FillTemplateRequestSchema = v.object({ data: v.optional(v.object({}), {}) })

export type FillTemplateRequest = v.InferOutput<typeof FillTemplateRequestSchema>

export const GeneratePDFPayloadSchema = v.object({ data: v.object({}) })

export type GeneratePDFPayload = v.InferOutput<typeof GeneratePDFPayloadSchema>

export const ImageAnchorSchema = v.pipe(
  v.picklist(['nw', 'n', 'ne', 'w', 'c', 'e', 'sw', 's']),
  v.description('An enumeration.'),
)

export type ImageAnchor = v.InferOutput<typeof ImageAnchorSchema>

export const ImageFieldSchema = v.object({
  anchor: v.optional(ImageAnchorSchema, 'c'),
  bbox: BoundingBoxSchema,
  name: v.pipe(v.string(), v.minCodePoints(1)),
  page: v.pipe(v.number(), v.integer(), v.minValue(0)),
  required: v.optional(v.boolean(), true),
  type: v.optional(v.literal('image'), 'image'),
})

export type ImageField = v.InferOutput<typeof ImageFieldSchema>

export const PreviewModelSchema = v.object({
  css: v.string(),
  data: v.object({}),
  footer_html: v.optional(v.string()),
  header_html: v.optional(v.string()),
  template_html: v.string(),
})

export type PreviewModel = v.InferOutput<typeof PreviewModelSchema>

export const PreviewResponseSchema = v.object({ html: v.string() })

export type PreviewResponse = v.InferOutput<typeof PreviewResponseSchema>

export const ResponseErrorSchema = v.object({ message: v.string() })

export type ResponseError = v.InferOutput<typeof ResponseErrorSchema>

export const ResponseOkDesignerTemplateSchema = v.object({ results: DesignerTemplateSchema })

export type ResponseOkDesignerTemplate = v.InferOutput<typeof ResponseOkDesignerTemplateSchema>

export const ResponseOkHttpUrlSchema = v.object({
  results: v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
})

export type ResponseOkHttpUrl = v.InferOutput<typeof ResponseOkHttpUrlSchema>

export const TextFieldSchema = v.object({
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
})

export type TextField = v.InferOutput<typeof TextFieldSchema>

export const TemplateSchema = v.object({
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
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = v.object({
  results: v.array(TemplateSchema),
})

export type ResponseOkListAppsApiRoutesTemplatesTemplate = v.InferOutput<
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema
>

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = v.object({
  results: v.array(DesignerTemplateSchema),
})

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate = v.InferOutput<
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema
>

export const ResponseOkNoneTypeSchema = v.object({ results: v.nullable(v.any()) })

export type ResponseOkNoneType = v.InferOutput<typeof ResponseOkNoneTypeSchema>

export const ResponseOkPreviewResponseSchema = v.object({ results: PreviewResponseSchema })

export type ResponseOkPreviewResponse = v.InferOutput<typeof ResponseOkPreviewResponseSchema>

export const ResponseOkTemplateSchema = v.object({ results: TemplateSchema })

export type ResponseOkTemplate = v.InferOutput<typeof ResponseOkTemplateSchema>

export const UpdateTemplateRequestSchema = v.object({
  fields: v.array(
    v.union([
      v.intersect([DateFieldSchema, v.object({ type: v.literal('date') })]),
      v.intersect([TextFieldSchema, v.object({ type: v.literal('text') })]),
      v.intersect([ImageFieldSchema, v.object({ type: v.literal('image') })]),
      v.intersect([CheckBoxFieldSchema, v.object({ type: v.literal('check') })]),
    ]),
  ),
  name: v.optional(v.string()),
})

export type UpdateTemplateRequest = v.InferOutput<typeof UpdateTemplateRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getDesignerTemplatesIndexHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
})

export const postDesignerTemplatesIndexHandler = defineHandler({
  json: CreateOrUpdateTemplateRequestSchema,
  response: ResponseOkDesignerTemplateSchema,
})

export const postDesignerTemplatesPreviewHandler = defineHandler({
  json: PreviewModelSchema,
  response: ResponseOkPreviewResponseSchema,
})

export const getDesignerTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseOkDesignerTemplateSchema,
})

export const putDesignerTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CreateOrUpdateTemplateRequestSchema,
  response: ResponseOkDesignerTemplateSchema,
})

export const deleteDesignerTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseOkNoneTypeSchema,
})

export const postDesignerTemplatesIdGenerateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: GeneratePDFPayloadSchema,
  response: v.any(),
})

export const getTemplatesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
})

export const postTemplatesHandler = defineHandler({
  form: BodyCreateSchema,
  response: ResponseOkTemplateSchema,
})

export const getTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseOkTemplateSchema,
})

export const putTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateTemplateRequestSchema,
  response: ResponseOkTemplateSchema,
})

export const deleteTemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseOkNoneTypeSchema,
})

export const getTemplatesIdFileHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ResponseOkHttpUrlSchema,
})

export const postTemplatesIdFillHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: FillTemplateRequestSchema,
  response: v.any(),
})
