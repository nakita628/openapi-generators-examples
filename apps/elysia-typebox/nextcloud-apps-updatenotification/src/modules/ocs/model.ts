import { t, type UnwrapSchema } from 'elysia'
import { AppSchema, OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  apiGetAppListParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    newVersion: t.String(),
  }),
  apiGetAppListHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiGetAppListResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ missing: t.Array(AppSchema), available: t.Array(AppSchema) }),
    }),
  }),
  apiGetAppListResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiGetAppListResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiGetAppListResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        appstore_disabled: t.Boolean(),
        already_on_latest: t.Optional(t.Boolean()),
      }),
    }),
  }),
  apiGetAppChangelogEntryParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    appId: t.String(),
  }),
  apiGetAppChangelogEntryQuery: t.Object({
    version: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
  }),
  apiGetAppChangelogEntryHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiGetAppChangelogEntryResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ appName: t.String(), content: t.String(), version: t.String() }),
    }),
  }),
  apiGetAppChangelogEntryResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
  apiGetAppChangelogEntryResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiGetAppChangelogEntryResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  apiGetAppChangelogEntryResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
