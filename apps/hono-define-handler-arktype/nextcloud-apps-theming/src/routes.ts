import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BackgroundSchema = type({
  backgroundImage: 'string | null',
  backgroundColor: 'string',
  primaryColor: 'string',
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Background = typeof BackgroundSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const PublicCapabilitiesSchema = type({
  theming: type({
    name: 'string',
    productName: 'string',
    url: 'string',
    imprintUrl: 'string',
    privacyUrl: 'string',
    slogan: 'string',
    color: 'string',
    'color-text': 'string',
    'color-element': 'string',
    'color-element-bright': 'string',
    'color-element-dark': 'string',
    logo: 'string',
    background: 'string',
    'background-text': 'string',
    'background-plain': 'boolean',
    'background-default': 'boolean',
    logoheader: 'string',
    favicon: 'string',
    primaryColor: 'string',
    backgroundColor: 'string',
    defaultPrimaryColor: 'string',
    defaultBackgroundColor: 'string',
    inverted: 'boolean',
    cacheBuster: 'string',
    enabledThemes: 'string[]',
    toastTimeout: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    toastTimeoutValues: type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array(),
  }),
})

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsThemingThemeThemeIdCssHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'plain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'withCustomCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getIndexPhpAppsThemingImageKeyHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'useSvg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getIndexPhpAppsThemingManifestAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: 'string',
      short_name: 'string',
      start_url: 'string',
      theme_color: 'string',
      background_color: 'string',
      description: 'string',
      icons: type(
        type({
          src: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          type: 'string',
          sizes: 'string',
        }),
      ).array(),
      display_override: 'string[]',
      display: 'string',
    })['~standard'],
  },
})

export const getIndexPhpAppsThemingFaviconAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
})

export const getIndexPhpAppsThemingIconAppHandler = defineHandler({
  param: { '~standard': type({ app: 'string' })['~standard'] },
})

export const getIndexPhpAppsThemingImgAppImageHandler = defineHandler({
  param: { '~standard': type({ app: 'string', image: type('string').and(/^.+$/) })['~standard'] },
})

export const getIndexPhpAppsThemingBackgroundHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postIndexPhpAppsThemingBackgroundTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'value?': type('string').describe('Path of the background image'),
      'color?': type('string | null').describe('Color for the background'),
    })['~standard'],
  },
  response: { '~standard': BackgroundSchema['~standard'] },
})

export const deleteIndexPhpAppsThemingBackgroundCustomHandler = defineHandler({
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BackgroundSchema['~standard'] },
})

export const putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})

export const deleteOcsV2PhpAppsThemingApiV1ThemeThemeIdHandler = defineHandler({
  param: { '~standard': type({ themeId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })['~standard'],
  },
})
