import { Hono } from 'hono'
import {
  getExportOrgAssetsCiscoCsvHandler,
  getExportOrgAssetsCsvHandler,
  getExportOrgAssetsJsonHandler,
  getExportOrgAssetsJsonlHandler,
  getExportOrgAssetsNmapXmlHandler,
  getExportOrgAssetsServicenowCsvHandler,
  getExportOrgAssetsServicenowJsonHandler,
  getExportOrgAssetsSyncCreatedAssetsJsonHandler,
  getExportOrgAssetsSyncUpdatedAssetsJsonHandler,
  getExportOrgServicesCsvHandler,
  getExportOrgServicesJsonHandler,
  getExportOrgServicesJsonlHandler,
  getExportOrgServicesServicenowCsvHandler,
  getExportOrgSitesCsvHandler,
  getExportOrgSitesJsonHandler,
  getExportOrgSitesJsonlHandler,
  getExportOrgWirelessCsvHandler,
  getExportOrgWirelessJsonHandler,
  getExportOrgWirelessJsonlHandler,
} from '../routes'

export const exportHandler = new Hono()
  .get(
    '/export/org/assets.cisco.csv',
    getExportOrgAssetsCiscoCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.csv',
    getExportOrgAssetsCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.json',
    getExportOrgAssetsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.jsonl',
    getExportOrgAssetsJsonlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.nmap.xml',
    getExportOrgAssetsNmapXmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.servicenow.csv',
    getExportOrgAssetsServicenowCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets.servicenow.json',
    getExportOrgAssetsServicenowJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets/sync/created/assets.json',
    getExportOrgAssetsSyncCreatedAssetsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/assets/sync/updated/assets.json',
    getExportOrgAssetsSyncUpdatedAssetsJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/services.csv',
    getExportOrgServicesCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/services.json',
    getExportOrgServicesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/services.jsonl',
    getExportOrgServicesJsonlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/services.servicenow.csv',
    getExportOrgServicesServicenowCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/sites.csv',
    getExportOrgSitesCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/sites.json',
    getExportOrgSitesJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/sites.jsonl',
    getExportOrgSitesJsonlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/wireless.csv',
    getExportOrgWirelessCsvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/wireless.json',
    getExportOrgWirelessJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/export/org/wireless.jsonl',
    getExportOrgWirelessJsonlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
