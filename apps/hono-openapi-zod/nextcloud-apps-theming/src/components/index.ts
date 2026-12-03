import * as z from 'zod'

export const BackgroundSchema = z
  .object({
    backgroundImage: z.string().nullable(),
    backgroundColor: z.string(),
    primaryColor: z.string(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ ref: 'Background' })

export type Background = z.infer<typeof BackgroundSchema>

export const OCSMetaSchema = z
  .object({
    status: z.string(),
    statuscode: z.int(),
    message: z.string().exactOptional(),
    totalitems: z.string().exactOptional(),
    itemsperpage: z.string().exactOptional(),
  })
  .meta({ ref: 'OCSMeta' })

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = z
  .object({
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
  .meta({ ref: 'PublicCapabilities' })

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
