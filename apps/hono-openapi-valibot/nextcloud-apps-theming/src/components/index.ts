import * as v from 'valibot'

export const BackgroundSchema = v.pipe(
  v.object({
    backgroundImage: v.nullable(v.string()),
    backgroundColor: v.string(),
    primaryColor: v.string(),
    version: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'Background' }),
)

export type Background = v.InferOutput<typeof BackgroundSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = v.pipe(
  v.object({
    theming: v.object({
      name: v.string(),
      productName: v.string(),
      url: v.string(),
      imprintUrl: v.string(),
      privacyUrl: v.string(),
      slogan: v.string(),
      color: v.string(),
      'color-text': v.string(),
      'color-element': v.string(),
      'color-element-bright': v.string(),
      'color-element-dark': v.string(),
      logo: v.string(),
      background: v.string(),
      'background-text': v.string(),
      'background-plain': v.boolean(),
      'background-default': v.boolean(),
      logoheader: v.string(),
      favicon: v.string(),
      primaryColor: v.string(),
      backgroundColor: v.string(),
      defaultPrimaryColor: v.string(),
      defaultBackgroundColor: v.string(),
      inverted: v.boolean(),
      cacheBuster: v.string(),
      enabledThemes: v.array(v.string()),
      toastTimeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      toastTimeoutValues: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  }),
  v.metadata({ ref: 'PublicCapabilities' }),
)

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
