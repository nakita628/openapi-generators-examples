import { t, type UnwrapSchema } from 'elysia'

export const ExportModel = {
  getExportCsvRegistrierkassenByRegistrierkasseUuidBelegeParams: t.Object({
    registrierkasseUuid: t.String(),
  }),
  getExportCsvRegistrierkassenByRegistrierkasseUuidBelegeQuery: t.Object({
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
    posten: t.Optional(t.Boolean()),
  }),
  getExportDep131RegistrierkassenByRegistrierkasseUuidBelegeParams: t.Object({
    registrierkasseUuid: t.String(),
  }),
  getExportDep131RegistrierkassenByRegistrierkasseUuidBelegeQuery: t.Object({
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  getExportDep7RegistrierkassenByRegistrierkasseUuidBelegeParams: t.Object({
    registrierkasseUuid: t.String(),
  }),
  getExportDep7RegistrierkassenByRegistrierkasseUuidBelegeQuery: t.Object({
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  getExportGobdRegistrierkassenByRegistrierkasseUuidParams: t.Object({
    registrierkasseUuid: t.String(),
  }),
  getExportGobdRegistrierkassenByRegistrierkasseUuidQuery: t.Object({
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  getExportHtmlBelegeByBelegUuidParams: t.Object({ belegUuid: t.String() }),
  getExportPdfBelegeByBelegUuidParams: t.Object({ belegUuid: t.String() }),
  getExportQrBelegeByBelegUuidParams: t.Object({ belegUuid: t.String() }),
  getExportThermalPrintBelegeByBelegUuidParams: t.Object({ belegUuid: t.String() }),
  getExportThermalPrintBelegeByBelegUuidQuery: t.Object({
    qr: t.Optional(t.Boolean({ default: true })),
    width: t.Optional(t.Integer({ maximum: 9007199254740991, default: 42 })),
    dialect: t.Optional(
      t.UnionEnum(['escpos', 'escposlite', 'star', 'text'], { default: 'escpos' }),
    ),
    encoding: t.Optional(t.UnionEnum(['raw', 'base64'], { default: 'raw' })),
  }),
  getExportXlsRegistrierkassenByRegistrierkasseUuidBelegeParams: t.Object({
    registrierkasseUuid: t.String(),
  }),
  getExportXlsRegistrierkassenByRegistrierkasseUuidBelegeQuery: t.Object({
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
