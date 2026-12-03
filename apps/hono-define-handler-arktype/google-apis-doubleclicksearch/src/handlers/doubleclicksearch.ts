import { Hono } from 'hono'
import {
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionHandler,
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler,
  getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler,
  putDoubleclicksearchV2ConversionHandler,
  postDoubleclicksearchV2ConversionHandler,
  postDoubleclicksearchV2ConversionUpdateAvailabilityHandler,
  getDoubleclicksearchV2CustomerCustomerIdConversionHandler,
  postDoubleclicksearchV2ReportsHandler,
  postDoubleclicksearchV2ReportsGenerateHandler,
  getDoubleclicksearchV2ReportsReportIdHandler,
  getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler,
} from '../routes'

export const doubleclicksearchHandler = new Hono()
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/engine/:engineAccountId/conversion',
    getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdEngineEngineAccountIdConversionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/idmapping',
    getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdIdmappingHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/doubleclicksearch/v2/agency/:agencyId/advertiser/:advertiserId/savedcolumns',
    getDoubleclicksearchV2AgencyAgencyIdAdvertiserAdvertiserIdSavedcolumnsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/doubleclicksearch/v2/conversion',
    putDoubleclicksearchV2ConversionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/doubleclicksearch/v2/conversion',
    postDoubleclicksearchV2ConversionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/doubleclicksearch/v2/conversion/updateAvailability',
    postDoubleclicksearchV2ConversionUpdateAvailabilityHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/doubleclicksearch/v2/customer/:customerId/conversion',
    getDoubleclicksearchV2CustomerCustomerIdConversionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/doubleclicksearch/v2/reports',
    postDoubleclicksearchV2ReportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/doubleclicksearch/v2/reports/generate',
    postDoubleclicksearchV2ReportsGenerateHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/doubleclicksearch/v2/reports/:reportId',
    getDoubleclicksearchV2ReportsReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/doubleclicksearch/v2/reports/:reportId/files/:reportFragment',
    getDoubleclicksearchV2ReportsReportIdFilesReportFragmentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
