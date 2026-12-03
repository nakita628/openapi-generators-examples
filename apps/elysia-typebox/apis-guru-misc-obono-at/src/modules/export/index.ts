import { Elysia, t } from 'elysia'
import { ExportModel } from './model'

export const exportModule = new Elysia()
  .get('/export/csv/registrierkassen/:registrierkasseUuid/belege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportCsvRegistrierkassenByRegistrierkasseUuidBelegeParams,
    query: ExportModel.getExportCsvRegistrierkassenByRegistrierkasseUuidBelegeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['export'],
      operationId: 'getExportCsvRegistrierkassenByRegistrierkasseUuidBelege',
    },
  })
  .get('/export/dep131/registrierkassen/:registrierkasseUuid/belege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportDep131RegistrierkassenByRegistrierkasseUuidBelegeParams,
    query: ExportModel.getExportDep131RegistrierkassenByRegistrierkasseUuidBelegeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['export'],
      operationId: 'getExportDep131RegistrierkassenByRegistrierkasseUuidBelege',
    },
  })
  .get('/export/dep7/registrierkassen/:registrierkasseUuid/belege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportDep7RegistrierkassenByRegistrierkasseUuidBelegeParams,
    query: ExportModel.getExportDep7RegistrierkassenByRegistrierkasseUuidBelegeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['export'],
      operationId: 'getExportDep7RegistrierkassenByRegistrierkasseUuidBelege',
    },
  })
  .get('/export/gobd/registrierkassen/:registrierkasseUuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportGobdRegistrierkassenByRegistrierkasseUuidParams,
    query: ExportModel.getExportGobdRegistrierkassenByRegistrierkasseUuidQuery,
    response: { 200: t.Void() },
    detail: { tags: ['export'], operationId: 'getExportGobdRegistrierkassenByRegistrierkasseUuid' },
  })
  .get('/export/html/belege/:belegUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportHtmlBelegeByBelegUuidParams,
    response: { 200: t.Void() },
    detail: { tags: ['export'], operationId: 'getExportHtmlBelegeByBelegUuid' },
  })
  .get('/export/pdf/belege/:belegUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportPdfBelegeByBelegUuidParams,
    response: { 200: t.Void() },
    detail: { tags: ['export'], operationId: 'getExportPdfBelegeByBelegUuid' },
  })
  .get('/export/qr/belege/:belegUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportQrBelegeByBelegUuidParams,
    response: { 200: t.Void() },
    detail: { tags: ['export'], operationId: 'getExportQrBelegeByBelegUuid' },
  })
  .get('/export/thermal-print/belege/:belegUuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportThermalPrintBelegeByBelegUuidParams,
    query: ExportModel.getExportThermalPrintBelegeByBelegUuidQuery,
    response: { 200: t.Void() },
    detail: { tags: ['export'], operationId: 'getExportThermalPrintBelegeByBelegUuid' },
  })
  .get('/export/xls/registrierkassen/:registrierkasseUuid/belege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportModel.getExportXlsRegistrierkassenByRegistrierkasseUuidBelegeParams,
    query: ExportModel.getExportXlsRegistrierkassenByRegistrierkasseUuidBelegeQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['export'],
      operationId: 'getExportXlsRegistrierkassenByRegistrierkasseUuidBelege',
    },
  })
