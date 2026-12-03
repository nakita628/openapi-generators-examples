import { t, type UnwrapSchema } from 'elysia'
import {
  AssetSchema,
  AssetServiceNowSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
} from '../../components/schemas'

export const ExportModel = {
  exportAssetsCiscoCSVQuery: t.Object({ search: t.Optional(t.String()) }),
  exportAssetsCSVQuery: t.Object({ search: t.Optional(t.String()) }),
  exportAssetsJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportAssetsJSONResponse200: t.Array(AssetSchema),
  exportAssetsJSONLQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportAssetsJSONLResponse200: t.File(),
  exportAssetsNmapXMLQuery: t.Object({ search: t.Optional(t.String()) }),
  snowExportAssetsJSONResponse200: t.Array(AssetServiceNowSchema),
  splunkAssetSyncCreatedJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    since: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
    ),
  }),
  splunkAssetSyncUpdatedJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    since: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576300370 }),
    ),
  }),
  exportServicesCSVQuery: t.Object({ search: t.Optional(t.String()) }),
  exportServicesJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportServicesJSONResponse200: t.Array(ServiceSchema),
  exportServicesJSONLQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportServicesJSONLResponse200: t.File(),
  exportSitesJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportSitesJSONResponse200: t.Array(SiteSchema),
  exportSitesJSONLQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportSitesJSONLResponse200: t.File(),
  exportWirelessCSVQuery: t.Object({ search: t.Optional(t.String()) }),
  exportWirelessJSONQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportWirelessJSONResponse200: t.Array(WirelessSchema),
  exportWirelessJSONLQuery: t.Object({
    search: t.Optional(t.String()),
    fields: t.Optional(t.String()),
  }),
  exportWirelessJSONLResponse200: t.File(),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
