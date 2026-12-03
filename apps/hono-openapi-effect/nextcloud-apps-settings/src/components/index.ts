import { Schema, SchemaTransformation } from 'effect'

export const DeclarativeFormFieldSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  description: Schema.optionalKey(Schema.String),
  type: Schema.Literals([
    'text',
    'password',
    'email',
    'tel',
    'url',
    'number',
    'checkbox',
    'multi-checkbox',
    'radio',
    'select',
    'multi-select',
  ]),
  placeholder: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  default: Schema.Struct({}),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String,
        Schema.Struct({ name: Schema.String, value: Schema.Struct({}) }),
      ]),
    ),
  ),
  value: Schema.Union([
    Schema.String,
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    Schema.Number,
    Schema.Boolean,
    Schema.Array(Schema.String),
  ]),
  sensitive: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DeclarativeFormField' })

export type DeclarativeFormField = Schema.Schema.Type<typeof DeclarativeFormFieldSchema>

export const DeclarativeFormSchema = Schema.Struct({
  id: Schema.String,
  priority: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  section_type: Schema.Literals(['admin', 'personal']),
  section_id: Schema.String,
  storage_type: Schema.Literals(['internal', 'external']),
  title: Schema.String,
  description: Schema.optionalKey(Schema.String),
  doc_url: Schema.optionalKey(Schema.String),
  app: Schema.String,
  fields: Schema.Array(DeclarativeFormFieldSchema),
}).annotate({ identifier: 'DeclarativeForm' })

export type DeclarativeForm = Schema.Schema.Type<typeof DeclarativeFormSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
