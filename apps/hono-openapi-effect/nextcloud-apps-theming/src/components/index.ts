import { Schema, SchemaTransformation } from 'effect'

export const BackgroundSchema = Schema.Struct({
  backgroundImage: Schema.NullOr(Schema.String),
  backgroundColor: Schema.String,
  primaryColor: Schema.String,
  version: Schema.Union([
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
}).annotate({ identifier: 'Background' })

export type Background = Schema.Schema.Type<typeof BackgroundSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  theming: Schema.Struct({
    name: Schema.String,
    productName: Schema.String,
    url: Schema.String,
    imprintUrl: Schema.String,
    privacyUrl: Schema.String,
    slogan: Schema.String,
    color: Schema.String,
    'color-text': Schema.String,
    'color-element': Schema.String,
    'color-element-bright': Schema.String,
    'color-element-dark': Schema.String,
    logo: Schema.String,
    background: Schema.String,
    'background-text': Schema.String,
    'background-plain': Schema.Boolean,
    'background-default': Schema.Boolean,
    logoheader: Schema.String,
    favicon: Schema.String,
    primaryColor: Schema.String,
    backgroundColor: Schema.String,
    defaultPrimaryColor: Schema.String,
    defaultBackgroundColor: Schema.String,
    inverted: Schema.Boolean,
    cacheBuster: Schema.String,
    enabledThemes: Schema.Array(Schema.String),
    toastTimeout: Schema.Union([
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
    toastTimeoutValues: Schema.Array(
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
    ),
  }),
}).annotate({ identifier: 'PublicCapabilities' })

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
