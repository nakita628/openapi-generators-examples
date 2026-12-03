import { Hono } from 'hono'
import {
  getExportCsvRegistrierkassenRegistrierkasseUuidBelegeHandler,
  getExportDep131RegistrierkassenRegistrierkasseUuidBelegeHandler,
  getExportDep7RegistrierkassenRegistrierkasseUuidBelegeHandler,
  getExportGobdRegistrierkassenRegistrierkasseUuidHandler,
  getExportHtmlBelegeBelegUuidHandler,
  getExportPdfBelegeBelegUuidHandler,
  getExportQrBelegeBelegUuidHandler,
  getExportThermalPrintBelegeBelegUuidHandler,
  getExportXlsRegistrierkassenRegistrierkasseUuidBelegeHandler,
} from '../routes'

export const exportHandler = new Hono()
  .get(
    '/export/csv/registrierkassen/:registrierkasseUuid/belege',
    getExportCsvRegistrierkassenRegistrierkasseUuidBelegeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/dep131/registrierkassen/:registrierkasseUuid/belege',
    getExportDep131RegistrierkassenRegistrierkasseUuidBelegeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/export/dep7/registrierkassen/:registrierkasseUuid/belege',
    getExportDep7RegistrierkassenRegistrierkasseUuidBelegeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/export/gobd/registrierkassen/:registrierkasseUuid',
    getExportGobdRegistrierkassenRegistrierkasseUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/html/belege/:belegUuid',
    getExportHtmlBelegeBelegUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/pdf/belege/:belegUuid',
    getExportPdfBelegeBelegUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/qr/belege/:belegUuid',
    getExportQrBelegeBelegUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/thermal-print/belege/:belegUuid',
    getExportThermalPrintBelegeBelegUuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/xls/registrierkassen/:registrierkasseUuid/belege',
    getExportXlsRegistrierkassenRegistrierkasseUuidBelegeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
