import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BodyCreateSchema = Schema.Struct({ file: Schema.instanceOf(File) })

export type BodyCreate = Schema.Schema.Type<typeof BodyCreateSchema>

export const BoundingBoxSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)),
  width: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)),
  x: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
  y: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
})

export type BoundingBox = Schema.Schema.Type<typeof BoundingBoxSchema>

export const CheckBoxFieldSchema = Schema.Struct({
  bbox: BoundingBoxSchema,
  eval: Schema.Union([
    Schema.Boolean,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ]).pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  type: Schema.Literal('check'),
})

export type CheckBoxField = Schema.Schema.Type<typeof CheckBoxFieldSchema>

export const FormatSchema = Schema.Literals(['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6']).annotate({
  description: 'An enumeration.',
})

export type Format = Schema.Schema.Type<typeof FormatSchema>

export const OrientationSchema = Schema.Literals(['landscape', 'portrait']).annotate({
  description: 'An enumeration.',
})

export type Orientation = Schema.Schema.Type<typeof OrientationSchema>

export const CreateOrUpdateTemplateRequestSchema = Schema.Struct({
  components: Schema.Array(Schema.Struct({})),
  css: Schema.String,
  footer_html: Schema.optionalKey(Schema.String),
  format: FormatSchema,
  header_html: Schema.optionalKey(Schema.String),
  name: Schema.String,
  orientation: OrientationSchema,
  preview_payload: Schema.Struct({}),
  template_html: Schema.String,
})

export type CreateOrUpdateTemplateRequest = Schema.Schema.Type<
  typeof CreateOrUpdateTemplateRequestSchema
>

export const FontSchema = Schema.Literals(['courier', 'helvetica', 'times_roman']).annotate({
  description: 'An enumeration.',
})

export type Font = Schema.Schema.Type<typeof FontSchema>

export const HorizontalAlignSchema = Schema.Literals(['L', 'C', 'R']).annotate({
  description: 'An enumeration.',
})

export type HorizontalAlign = Schema.Schema.Type<typeof HorizontalAlignSchema>

export const VerticalAlignSchema = Schema.Literals(['T', 'C', 'B']).annotate({
  description: 'An enumeration.',
})

export type VerticalAlign = Schema.Schema.Type<typeof VerticalAlignSchema>

export const DateFieldSchema = Schema.Struct({
  bbox: BoundingBoxSchema,
  cell_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  cell_offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  cells: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('black'))),
  font: FontSchema.pipe(Schema.withDecodingDefault(Effect.succeed('helvetica'))),
  font_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(10)),
  ),
  format: Schema.String,
  h_align: HorizontalAlignSchema.pipe(Schema.withDecodingDefault(Effect.succeed('L'))),
  locale: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 5, { expected: 'a string of 5 characters' }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('en_US'))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  type: Schema.Literal('date'),
  v_align: VerticalAlignSchema.pipe(Schema.withDecodingDefault(Effect.succeed('B'))),
})

export type DateField = Schema.Schema.Type<typeof DateFieldSchema>

export const DesignerTemplateSchema = Schema.Struct({
  components: Schema.Array(Schema.Struct({})),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  css: Schema.String,
  footer_html: Schema.optionalKey(Schema.String),
  format: FormatSchema,
  header_html: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.String,
  orientation: OrientationSchema,
  preview_payload: Schema.Struct({}),
  template_html: Schema.String,
})

export type DesignerTemplate = Schema.Schema.Type<typeof DesignerTemplateSchema>

export const FillTemplateRequestSchema = Schema.Struct({
  data: Schema.Struct({}).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
})

export type FillTemplateRequest = Schema.Schema.Type<typeof FillTemplateRequestSchema>

export const GeneratePDFPayloadSchema = Schema.Struct({ data: Schema.Struct({}) })

export type GeneratePDFPayload = Schema.Schema.Type<typeof GeneratePDFPayloadSchema>

export const ImageAnchorSchema = Schema.Literals([
  'nw',
  'n',
  'ne',
  'w',
  'c',
  'e',
  'sw',
  's',
]).annotate({ description: 'An enumeration.' })

export type ImageAnchor = Schema.Schema.Type<typeof ImageAnchorSchema>

export const ImageFieldSchema = Schema.Struct({
  anchor: ImageAnchorSchema.pipe(Schema.withDecodingDefault(Effect.succeed('c'))),
  bbox: BoundingBoxSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  type: Schema.Literal('image').pipe(Schema.withDecodingDefault(Effect.succeed('image'))),
})

export type ImageField = Schema.Schema.Type<typeof ImageFieldSchema>

export const PreviewModelSchema = Schema.Struct({
  css: Schema.String,
  data: Schema.Struct({}),
  footer_html: Schema.optionalKey(Schema.String),
  header_html: Schema.optionalKey(Schema.String),
  template_html: Schema.String,
})

export type PreviewModel = Schema.Schema.Type<typeof PreviewModelSchema>

export const PreviewResponseSchema = Schema.Struct({ html: Schema.String })

export type PreviewResponse = Schema.Schema.Type<typeof PreviewResponseSchema>

export const ResponseErrorSchema = Schema.Struct({ message: Schema.String })

export type ResponseError = Schema.Schema.Type<typeof ResponseErrorSchema>

export const ResponseOkDesignerTemplateSchema = Schema.Struct({ results: DesignerTemplateSchema })

export type ResponseOkDesignerTemplate = Schema.Schema.Type<typeof ResponseOkDesignerTemplateSchema>

export const ResponseOkHttpUrlSchema = Schema.Struct({
  results: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2083, {
      expected: 'a string of at most 2083 characters',
    }),
  ),
})

export type ResponseOkHttpUrl = Schema.Schema.Type<typeof ResponseOkHttpUrlSchema>

export const TextFieldSchema = Schema.Struct({
  bbox: BoundingBoxSchema,
  cell_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  cell_offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(0)),
  ),
  cells: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  color: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('black'))),
  font: FontSchema.pipe(Schema.withDecodingDefault(Effect.succeed('helvetica'))),
  font_size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).pipe(
    Schema.withDecodingDefault(Effect.succeed(10)),
  ),
  h_align: HorizontalAlignSchema.pipe(Schema.withDecodingDefault(Effect.succeed('L'))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  required: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  type: Schema.Literal('text'),
  v_align: VerticalAlignSchema.pipe(Schema.withDecodingDefault(Effect.succeed('B'))),
})

export type TextField = Schema.Schema.Type<typeof TextFieldSchema>

export const TemplateSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  fields: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = DateFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('date') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = TextFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('text') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = ImageFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('image') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CheckBoxFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('check') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  pages: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
  size_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const ResponseOkListAppsApiRoutesTemplatesTemplateSchema = Schema.Struct({
  results: Schema.Array(TemplateSchema),
})

export type ResponseOkListAppsApiRoutesTemplatesTemplate = Schema.Schema.Type<
  typeof ResponseOkListAppsApiRoutesTemplatesTemplateSchema
>

export const ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema = Schema.Struct({
  results: Schema.Array(DesignerTemplateSchema),
})

export type ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate = Schema.Schema.Type<
  typeof ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema
>

export const ResponseOkNoneTypeSchema = Schema.Struct({ results: Schema.NullOr(Schema.Unknown) })

export type ResponseOkNoneType = Schema.Schema.Type<typeof ResponseOkNoneTypeSchema>

export const ResponseOkPreviewResponseSchema = Schema.Struct({ results: PreviewResponseSchema })

export type ResponseOkPreviewResponse = Schema.Schema.Type<typeof ResponseOkPreviewResponseSchema>

export const ResponseOkTemplateSchema = Schema.Struct({ results: TemplateSchema })

export type ResponseOkTemplate = Schema.Schema.Type<typeof ResponseOkTemplateSchema>

export const UpdateTemplateRequestSchema = Schema.Struct({
  fields: Schema.Array(
    Schema.Union([
      (() => {
        const M0 = DateFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('date') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = TextFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('text') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = ImageFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('image') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = CheckBoxFieldSchema
        const M1 = Schema.Struct({ type: Schema.Literal('check') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type UpdateTemplateRequest = Schema.Schema.Type<typeof UpdateTemplateRequestSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }

export const getDesignerTemplatesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ),
})

export const postDesignerTemplatesIndexHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema),
})

export const postDesignerTemplatesPreviewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PreviewModelSchema),
  response: Schema.toStandardSchemaV1(ResponseOkPreviewResponseSchema),
})

export const getDesignerTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema),
})

export const putDesignerTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrUpdateTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseOkDesignerTemplateSchema),
})

export const deleteDesignerTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseOkNoneTypeSchema),
})

export const postDesignerTemplatesIdGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(GeneratePDFPayloadSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResponseOkListAppsApiRoutesTemplatesTemplateSchema),
})

export const postTemplatesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(BodyCreateSchema),
  response: Schema.toStandardSchemaV1(ResponseOkTemplateSchema),
})

export const getTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseOkTemplateSchema),
})

export const putTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(ResponseOkTemplateSchema),
})

export const deleteTemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseOkNoneTypeSchema),
})

export const getTemplatesIdFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ResponseOkHttpUrlSchema),
})

export const postTemplatesIdFillHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(FillTemplateRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})
