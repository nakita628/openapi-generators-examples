import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  apiListCategoriesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiListCategoriesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(t.Object({ id: t.String(), displayName: t.String() })),
    }),
  }),
  apiListCategoriesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiListCategoriesResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiListAppsQuery: t.Object({ details: t.Optional(t.Boolean({ default: false })) }),
  apiListAppsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiListAppsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(
        t.Object({
          id: t.String(),
          name: t.String(),
          groups: t.Array(t.String()),
          internal: t.Boolean(),
          isCompatible: t.Boolean(),
          missingDependencies: t.Optional(t.Array(t.String())),
        }),
      ),
    }),
  }),
  apiListAppsResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiListAppsResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiEnableAppHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiEnableAppBody: t.Object({
    appId: t.String({ description: '- The app to enable' }),
    groups: t.Optional(
      t.Array(t.String(), { description: '- The groups to enable the app for', default: [] }),
    ),
    force: t.Optional(
      t.Boolean({
        description:
          '- Whether to force enable the app even if Nextcloud version requirements are not met',
        default: false,
      }),
    ),
  }),
  apiEnableAppResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ update_required: t.Boolean() }) }),
  }),
  apiEnableAppResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiEnableAppResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiDisableAppHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiDisableAppBody: t.Object({ appId: t.String({ description: '- The app to disable' }) }),
  apiDisableAppResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
  apiDisableAppResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiDisableAppResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiUninstallAppHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiUninstallAppBody: t.Object({ appId: t.String({ description: '- The app to uninstall' }) }),
  apiUninstallAppResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
  apiUninstallAppResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiUninstallAppResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiUpdateAppHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiUpdateAppBody: t.Object({ appId: t.String({ description: '- The app to update' }) }),
  apiUpdateAppResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }) }),
  apiUpdateAppResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiUpdateAppResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiEnableBundleHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiEnableBundleBody: t.Object({ bundleId: t.String({ description: '- The bundle to enable' }) }),
  apiEnableBundleResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
  apiEnableBundleResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiEnableBundleResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
