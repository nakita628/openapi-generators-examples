import { Type, type Static } from 'typebox'

export const BackgroundSchema = Type.Object(
  {
    backgroundImage: Type.Union([Type.String(), Type.Null()]),
    backgroundColor: Type.String(),
    primaryColor: Type.String(),
    version: Type.Integer(),
  },
  { ref: 'Background' },
)

export type Background = Static<typeof BackgroundSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = Type.Object(
  {
    theming: Type.Object({
      name: Type.String(),
      productName: Type.String(),
      url: Type.String(),
      imprintUrl: Type.String(),
      privacyUrl: Type.String(),
      slogan: Type.String(),
      color: Type.String(),
      'color-text': Type.String(),
      'color-element': Type.String(),
      'color-element-bright': Type.String(),
      'color-element-dark': Type.String(),
      logo: Type.String(),
      background: Type.String(),
      'background-text': Type.String(),
      'background-plain': Type.Boolean(),
      'background-default': Type.Boolean(),
      logoheader: Type.String(),
      favicon: Type.String(),
      primaryColor: Type.String(),
      backgroundColor: Type.String(),
      defaultPrimaryColor: Type.String(),
      defaultBackgroundColor: Type.String(),
      inverted: Type.Boolean(),
      cacheBuster: Type.String(),
      enabledThemes: Type.Array(Type.String()),
      toastTimeout: Type.Integer(),
      toastTimeoutValues: Type.Array(Type.Integer()),
    }),
  },
  { ref: 'PublicCapabilities' },
)

export type PublicCapabilities = Static<typeof PublicCapabilitiesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
