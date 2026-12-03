import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BackgroundSchema = v.object({
  backgroundImage: v.nullable(v.string()),
  backgroundColor: v.string(),
  primaryColor: v.string(),
  version: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type Background = v.InferOutput<typeof BackgroundSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = v.object({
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
})

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsThemingThemeThemeIdCssHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  query: v.object({
    plain: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    withCustomCss: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getIndexPhpAppsThemingImageKeyHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.object({
    useSvg: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getIndexPhpAppsThemingManifestAppHandler = defineHandler({
  param: v.object({ app: v.optional(v.string(), 'core') }),
  response: v.object({
    name: v.string(),
    short_name: v.string(),
    start_url: v.string(),
    theme_color: v.string(),
    background_color: v.string(),
    description: v.string(),
    icons: v.array(
      v.object({
        src: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.string(),
        sizes: v.string(),
      }),
    ),
    display_override: v.array(v.string()),
    display: v.string(),
  }),
})

export const getIndexPhpAppsThemingFaviconAppHandler = defineHandler({
  param: v.object({ app: v.optional(v.string(), 'core') }),
})

export const getIndexPhpAppsThemingIconAppHandler = defineHandler({
  param: v.object({ app: v.optional(v.string(), 'core') }),
})

export const getIndexPhpAppsThemingImgAppImageHandler = defineHandler({
  param: v.object({ app: v.string(), image: v.pipe(v.string(), v.regex(/^.+$/)) }),
})

export const getIndexPhpAppsThemingBackgroundHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postIndexPhpAppsThemingBackgroundTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    value: v.pipe(v.optional(v.string(), ''), v.description('Path of the background image')),
    color: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('Color for the background'),
    ),
  }),
  response: BackgroundSchema,
})

export const deleteIndexPhpAppsThemingBackgroundCustomHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: BackgroundSchema,
})

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})
