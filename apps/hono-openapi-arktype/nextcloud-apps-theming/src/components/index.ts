import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Background' })

export type Background = typeof BackgroundSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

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
}).configure({ ref: 'PublicCapabilities' })

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
