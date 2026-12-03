import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const IndexPhpModel = {
  themingGetImageParams: t.Object({ key: t.String() }),
  themingGetImageQuery: t.Object({ useSvg: t.Optional(t.Boolean({ default: true })) }),
  themingGetManifestParams: t.Object({ app: t.String({ default: 'core' }) }),
  themingGetManifestResponse200: t.Object({
    name: t.String(),
    short_name: t.String(),
    start_url: t.String(),
    theme_color: t.String(),
    background_color: t.String(),
    description: t.String(),
    icons: t.Array(
      t.Object({ src: t.String({ minLength: 1 }), type: t.String(), sizes: t.String() }),
    ),
    display_override: t.Array(t.String()),
    display: t.String(),
  }),
  themingGetManifestResponse404: t.Unknown(),
  iconGetFaviconParams: t.Object({ app: t.String({ default: 'core' }) }),
  iconGetTouchIconParams: t.Object({ app: t.String({ default: 'core' }) }),
  iconGetThemedIconParams: t.Object({ app: t.String(), image: t.String({ pattern: '^.+$' }) }),
  userThemeGetBackgroundHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userThemeGetBackgroundResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeSetBackgroundParams: t.Object({ type: t.String() }),
  userThemeSetBackgroundHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userThemeSetBackgroundBody: t.Object({
    value: t.Optional(t.String({ description: 'Path of the background image', default: '' })),
    color: t.Optional(
      t.Union([t.String({ description: 'Color for the background', default: null }), t.Null()]),
    ),
  }),
  userThemeSetBackgroundResponse400: t.Object({ error: t.String() }),
  userThemeSetBackgroundResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeSetBackgroundResponse500: t.Object({ error: t.String() }),
  userThemeDeleteBackgroundHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userThemeDeleteBackgroundResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
