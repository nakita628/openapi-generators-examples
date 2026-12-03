import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  userThemeEnableThemeParams: t.Object({ themeId: t.String() }),
  userThemeEnableThemeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userThemeEnableThemeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeEnableThemeResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeEnableThemeResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeDisableThemeParams: t.Object({ themeId: t.String() }),
  userThemeDisableThemeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userThemeDisableThemeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeDisableThemeResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userThemeDisableThemeResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
