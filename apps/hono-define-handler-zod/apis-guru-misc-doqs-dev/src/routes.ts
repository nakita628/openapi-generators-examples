import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BodyCreateSchema = z.object({ file: z.file() })

export type BodyCreate = z.infer<typeof BodyCreateSchema>

export const BoundingBoxSchema = z.object({
  height: z.number().min(1),
  width: z.number().min(1),
  x: z.number().min(0),
  y: z.number().min(0),
})

export type BoundingBox = z.infer<typeof BoundingBoxSchema>

export const CheckBoxFieldSchema = z.object({
  bbox: BoundingBoxSchema,
  eval: z
    .union([z.boolean(), z.string().min(1)])
    .default(true)
    .exactOptional(),
  name: z.string().min(1),
  page: z.int().min(0),
  required: z.boolean().default(true).exactOptional(),
  type: z.literal('check'),
})

export type CheckBoxField = z.infer<typeof CheckBoxFieldSchema>

export const FormatSchema = z
  .enum(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6'])
  .meta({ description: 'An enumeration.' })

export type Format = z.infer<typeof FormatSchema>

export const OrientationSchema = z
  .enum(['landscape', 'portrait'])
  .meta({ description: 'An enumeration.' })

export type Orientation = z.infer<typeof OrientationSchema>

export const CreateOrUpdateTemplateRequestSchema = z.object({
  components: z.array(z.object({})),
  css: z.string(),
  footer_html: z.string().exactOptional(),
  format: FormatSchema,
  header_html: z.string().exactOptional(),
  name: z.string(),
  orientation: OrientationSchema,
  preview_payload: z.object({}),
  template_html: z.string(),
})

export type CreateOrUpdateTemplateRequest = z.infer<typeof CreateOrUpdateTemplateRequestSchema>

export const FontSchema = z
  .enum(['courier', 'helvetica', 'times_roman'])
  .meta({ description: 'An enumeration.' })

export type Font = z.infer<typeof FontSchema>

export const HorizontalAlignSchema = z
  .enum(['L', 'C', 'R'])
  .meta({ description: 'An enumeration.' })

export type HorizontalAlign = z.infer<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = z.enum(['T', 'C', 'B']).meta({ description: 'An enumeration.' })

export type VerticalAlign = z.infer<typeof VerticalAlignSchema>

export const DateFieldSchema = z.object({
  bbox: BoundingBoxSchema,
  cell_count: z.int().min(0).default(0).exactOptional(),
  cell_offset: z.int().min(0).default(0).exactOptional(),
  cells: z.boolean().default(false).exactOptional(),
  color: z.string().default('black').exactOptional(),
  font: FontSchema.default('helvetica').exactOptional(),
  font_size: z.int().positive().default(10).exactOptional(),
  format: z.string(),
  h_align: HorizontalAlignSchema.default('L').exactOptional(),
  locale: z.string().length(5).default('en_US').exactOptional(),
  name: z.string().min(1),
  page: z.int().min(0),
  required: z.boolean().default(true).exactOptional(),
  type: z.literal('date'),
  v_align: VerticalAlignSchema.default('B').exactOptional(),
})

export type DateField = z.infer<typeof DateFieldSchema>

export const DesignerTemplateSchema = z.object({
  components: z.array(z.object({})),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  css: z.string(),
  footer_html: z.string().exactOptional(),
  format: FormatSchema,
  header_html: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string(),
  orientation: OrientationSchema,
  preview_payload: z.object({}),
  template_html: z.string(),
})

export type DesignerTemplate = z.infer<typeof DesignerTemplateSchema>

export const FillTemplateRequestSchema = z.object({
  data: z.object({}).default({}).exactOptional(),
})

export type FillTemplateRequest = z.infer<typeof FillTemplateRequestSchema>

export const GeneratePDFPayloadSchema = z.object({ data: z.object({}) })

export type GeneratePDFPayload = z.infer<typeof GeneratePDFPayloadSchema>

export const ImageAnchorSchema = z
  .enum(['nw', 'n', 'ne', 'w', 'c', 'e', 'sw', 's'])
  .meta({ description: 'An enumeration.' })

export type ImageAnchor = z.infer<typeof ImageAnchorSchema>

export const ImageFieldSchema = z.object({
  anchor: ImageAnchorSchema.default('c').exactOptional(),
  bbox: BoundingBoxSchema,
  name: z.string().min(1),
  page: z.int().min(0),
  required: z.boolean().default(true).exactOptional(),
  type: z.literal('image').default('image').exactOptional(),
})

export type ImageField = z.infer<typeof ImageFieldSchema>

export const PreviewModelSchema = z.object({
  css: z.string(),
  data: z.object({}),
  footer_html: z.string().exactOptional(),
  header_html: z.string().exactOptional(),
  template_html: z.string(),
})

export type PreviewModel = z.infer<typeof PreviewModelSchema>

export const PreviewResponseSchema = z.object({ html: z.string() })

export type PreviewResponse = z.infer<typeof PreviewResponseSchema>

export const ResponseErrorSchema = z.object({ message: z.string() })

export type ResponseError = z.infer<typeof ResponseErrorSchema>

export const ResponseOkDesignerTemplateSchema = z.object({ results: DesignerTemplateSchema })

export type ResponseOkDesignerTemplate = z.infer<typeof ResponseOkDesignerTemplateSchema>

export const ResponseOkHttpUrlSchema = z.object({ results: z.url().min(1).max(2083) })

export type ResponseOkHttpUrl = z.infer<typeof ResponseOkHttpUrlSchema>

export const TextFieldSchema = z.object({
  bbox: BoundingBoxSchema,
  cell_count: z.int().min(0).default(0).exactOptional(),
  cell_offset: z.int().min(0).default(0).exactOptional(),
  cells: z.boolean().default(false).exactOptional(),
  color: z.string().default('black').exactOptional(),
  font: FontSchema.default('helvetica').exactOptional(),
  font_size: z.int().positive().default(10).exactOptional(),
  h_align: HorizontalAlignSchema.default('L').exactOptional(),
  name: z.string().min(1),
  page: z.int().min(0),
  required: z.boolean().default(true).exactOptional(),
  type: z.literal('text'),
  v_align: VerticalAlignSchema.default('B').exactOptional(),
})

export type TextField = z.infer<typeof TextFieldSchema>

export const TemplateSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  fields: z
    .array(
      z.xor([
        z.intersection(DateFieldSchema, z.object({ type: z.literal('date') })),
        z.intersection(TextFieldSchema, z.object({ type: z.literal('text') })),
        z.intersection(ImageFieldSchema, z.object({ type: z.literal('image') })),
        z.intersection(CheckBoxFieldSchema, z.object({ type: z.literal('check') })),
      ]),
    )
    .default([])
    .exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  pages: z.int().positive(),
  size_bytes: z.int().exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = z.object({
  results: z.array(TemplateSchema),
})

export type ResponseOkListAppsApiRoutesTemplatesTemplate = z.infer<
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema
>

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = z.object({
  results: z.array(DesignerTemplateSchema),
})

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate = z.infer<
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema
>

export const ResponseOkNoneTypeSchema = z.object({ results: z.any().nullable() })

export type ResponseOkNoneType = z.infer<typeof ResponseOkNoneTypeSchema>

export const ResponseOkPreviewResponseSchema = z.object({ results: PreviewResponseSchema })

export type ResponseOkPreviewResponse = z.infer<typeof ResponseOkPreviewResponseSchema>

export const ResponseOkTemplateSchema = z.object({ results: TemplateSchema })

export type ResponseOkTemplate = z.infer<typeof ResponseOkTemplateSchema>

export const UpdateTemplateRequestSchema = z.object({
  fields: z.array(
    z.xor([
      z.intersection(DateFieldSchema, z.object({ type: z.literal('date') })),
      z.intersection(TextFieldSchema, z.object({ type: z.literal('text') })),
      z.intersection(ImageFieldSchema, z.object({ type: z.literal('image') })),
      z.intersection(CheckBoxFieldSchema, z.object({ type: z.literal('check') })),
    ]),
  ),
  name: z.string().exactOptional(),
})

export type UpdateTemplateRequest = z.infer<typeof UpdateTemplateRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getDesignerTemplatesIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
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
  param: z.object({ id: z.string() }),
  response: ResponseOkDesignerTemplateSchema,
})

export const putDesignerTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CreateOrUpdateTemplateRequestSchema,
  response: ResponseOkDesignerTemplateSchema,
})

export const deleteDesignerTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseOkNoneTypeSchema,
})

export const postDesignerTemplatesIdGenerateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: GeneratePDFPayloadSchema,
  response: z.any(),
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
})

export const postTemplatesHandler = defineHandler({
  form: BodyCreateSchema,
  response: ResponseOkTemplateSchema,
})

export const getTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseOkTemplateSchema,
})

export const putTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateTemplateRequestSchema,
  response: ResponseOkTemplateSchema,
})

export const deleteTemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseOkNoneTypeSchema,
})

export const getTemplatesIdFileHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ResponseOkHttpUrlSchema,
})

export const postTemplatesIdFillHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: FillTemplateRequestSchema,
  response: z.any(),
})
