import { t } from 'elysia'

export const BackgroundSchema = t.Object({
  backgroundImage: t.Union([t.String(), t.Null()]),
  backgroundColor: t.String(),
  primaryColor: t.String(),
  version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const PublicCapabilitiesSchema = t.Object({
  theming: t.Object({
    name: t.String(),
    productName: t.String(),
    url: t.String(),
    imprintUrl: t.String(),
    privacyUrl: t.String(),
    slogan: t.String(),
    color: t.String(),
    'color-text': t.String(),
    'color-element': t.String(),
    'color-element-bright': t.String(),
    'color-element-dark': t.String(),
    logo: t.String(),
    background: t.String(),
    'background-text': t.String(),
    'background-plain': t.Boolean(),
    'background-default': t.Boolean(),
    logoheader: t.String(),
    favicon: t.String(),
    primaryColor: t.String(),
    backgroundColor: t.String(),
    defaultPrimaryColor: t.String(),
    defaultBackgroundColor: t.String(),
    inverted: t.Boolean(),
    cacheBuster: t.String(),
    enabledThemes: t.Array(t.String()),
    toastTimeout: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    toastTimeoutValues: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
})
