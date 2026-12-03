import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BackgroundSchema = z.object({
  backgroundImage: z.string().nullable(),
  backgroundColor: z.string(),
  primaryColor: z.string(),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type Background = z.infer<typeof BackgroundSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = z.object({
  theming: z.object({
    name: z.string(),
    productName: z.string(),
    url: z.string(),
    imprintUrl: z.string(),
    privacyUrl: z.string(),
    slogan: z.string(),
    color: z.string(),
    'color-text': z.string(),
    'color-element': z.string(),
    'color-element-bright': z.string(),
    'color-element-dark': z.string(),
    logo: z.string(),
    background: z.string(),
    'background-text': z.string(),
    'background-plain': z.boolean(),
    'background-default': z.boolean(),
    logoheader: z.string(),
    favicon: z.string(),
    primaryColor: z.string(),
    backgroundColor: z.string(),
    defaultPrimaryColor: z.string(),
    defaultBackgroundColor: z.string(),
    inverted: z.boolean(),
    cacheBuster: z.string(),
    enabledThemes: z.array(z.string()),
    toastTimeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    toastTimeoutValues: z.array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    ),
  }),
})

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsThemingThemeThemeIdCssHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  query: z.object({
    plain: z.stringbool().default(false).exactOptional(),
    withCustomCss: z.stringbool().default(false).exactOptional(),
  }),
})

export const getIndexPhpAppsThemingImageKeyHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ useSvg: z.stringbool().default(true).exactOptional() }),
})

export const getIndexPhpAppsThemingManifestAppHandler = defineHandler({
  param: z.object({ app: z.string().default('core') }),
  response: z.object({
    name: z.string(),
    short_name: z.string(),
    start_url: z.string(),
    theme_color: z.string(),
    background_color: z.string(),
    description: z.string(),
    icons: z.array(z.object({ src: z.string().min(1), type: z.string(), sizes: z.string() })),
    display_override: z.array(z.string()),
    display: z.string(),
  }),
})

export const getIndexPhpAppsThemingFaviconAppHandler = defineHandler({
  param: z.object({ app: z.string().default('core') }),
})

export const getIndexPhpAppsThemingIconAppHandler = defineHandler({
  param: z.object({ app: z.string().default('core') }),
})

export const getIndexPhpAppsThemingImgAppImageHandler = defineHandler({
  param: z.object({ app: z.string(), image: z.string().regex(/^.+$/) }),
})

export const getIndexPhpAppsThemingBackgroundHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
})

export const postIndexPhpAppsThemingBackgroundTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    value: z
      .string()
      .default('')
      .meta({ description: 'Path of the background image' })
      .exactOptional(),
    color: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'Color for the background' })
      .exactOptional(),
  }),
  response: BackgroundSchema,
})

export const deleteIndexPhpAppsThemingBackgroundCustomHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: BackgroundSchema,
})

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler = defineHandler({
  param: z.object({ themeId: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
