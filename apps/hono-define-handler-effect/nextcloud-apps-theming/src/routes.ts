import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
})

export type Background = Schema.Schema.Type<typeof BackgroundSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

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
})

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsThemingThemeThemeIdCssHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      plain: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      withCustomCss: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getIndexPhpAppsThemingImageKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      useSvg: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getIndexPhpAppsThemingManifestAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      short_name: Schema.String,
      start_url: Schema.String,
      theme_color: Schema.String,
      background_color: Schema.String,
      description: Schema.String,
      icons: Schema.Array(
        Schema.Struct({
          src: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          type: Schema.String,
          sizes: Schema.String,
        }),
      ),
      display_override: Schema.Array(Schema.String),
      display: Schema.String,
    }),
  ),
})

export const getIndexPhpAppsThemingFaviconAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
    }),
  ),
})

export const getIndexPhpAppsThemingIconAppHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      app: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('core'))),
    }),
  ),
})

export const getIndexPhpAppsThemingImgAppImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ app: Schema.String, image: Schema.String.check(Schema.isPattern(/^.+$/)) }),
  ),
})

export const getIndexPhpAppsThemingBackgroundHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postIndexPhpAppsThemingBackgroundTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Path of the background image',
      }),
      color: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Color for the background' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackgroundSchema),
})

export const deleteIndexPhpAppsThemingBackgroundCustomHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackgroundSchema),
})

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})
