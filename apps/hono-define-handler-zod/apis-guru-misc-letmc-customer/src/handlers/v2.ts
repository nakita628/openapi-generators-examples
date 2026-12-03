import { Hono } from 'hono'
import {
  getV2CustomerShortNameBranchBranchesHandler,
  getV2CustomerShortNameBranchBranchesBranchIDHandler,
  getV2CustomerShortNameLandlordAccountingHandler,
  getV2CustomerShortNameLandlordDocumentHandler,
  getV2CustomerShortNameLandlordInventoryHandler,
  getV2CustomerShortNameLandlordInvoiceHandler,
  getV2CustomerShortNameLandlordLandlordcrmentriesHandler,
  getV2CustomerShortNameLandlordMaintenanceHandler,
  getV2CustomerShortNameLandlordProfitlossHandler,
  getV2CustomerShortNameLandlordRentarrearsHandler,
  getV2CustomerShortNameLandlordSasHandler,
  getV2CustomerShortNameLandlordSettingsHandler,
  getV2CustomerShortNameLandlordSummaryHandler,
  getV2CustomerShortNameLandlordTenancyHandler,
  postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler,
  getV2CustomerShortNameLandlordTenancyagreementHandler,
  getV2CustomerShortNamePhotoDownloadHandler,
  getV2CustomerShortNamePropertyPropertyIDPhotosHandler,
  getV2CustomerShortNameSessionHandler,
  postV2CustomerShortNameSessionHandler,
  deleteV2CustomerShortNameSessionHandler,
  postV2CustomerShortNameSessionCreatelandlordloginHandler,
  putV2CustomerShortNameSessionPasswordHandler,
  postV2CustomerShortNameSessionResetpasswordHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/customer/:shortName/branch/branches',
    getV2CustomerShortNameBranchBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/branch/branches/:branchID',
    getV2CustomerShortNameBranchBranchesBranchIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/accounting',
    getV2CustomerShortNameLandlordAccountingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/document',
    getV2CustomerShortNameLandlordDocumentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/inventory',
    getV2CustomerShortNameLandlordInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/invoice',
    getV2CustomerShortNameLandlordInvoiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/landlordcrmentries',
    getV2CustomerShortNameLandlordLandlordcrmentriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/maintenance',
    getV2CustomerShortNameLandlordMaintenanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/profitloss',
    getV2CustomerShortNameLandlordProfitlossHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/rentarrears',
    getV2CustomerShortNameLandlordRentarrearsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/sas',
    getV2CustomerShortNameLandlordSasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/settings',
    getV2CustomerShortNameLandlordSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/summary',
    getV2CustomerShortNameLandlordSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancy',
    getV2CustomerShortNameLandlordTenancyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customer/:shortName/landlord/tenancyagreement',
    getV2CustomerShortNameLandlordTenancyagreementHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/photo/download',
    getV2CustomerShortNamePhotoDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/property/:propertyID/photos',
    getV2CustomerShortNamePropertyPropertyIDPhotosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customer/:shortName/session',
    getV2CustomerShortNameSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customer/:shortName/session',
    postV2CustomerShortNameSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customer/:shortName/session',
    deleteV2CustomerShortNameSessionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customer/:shortName/session/createlandlordlogin',
    postV2CustomerShortNameSessionCreatelandlordloginHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customer/:shortName/session/password',
    putV2CustomerShortNameSessionPasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customer/:shortName/session/resetpassword',
    postV2CustomerShortNameSessionResetpasswordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
