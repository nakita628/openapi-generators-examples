import { Elysia, t } from 'elysia'
import {
  BranchModelSchema,
  BranchModelResultsSchema,
  KeyValuePairStringStringSchema,
  LandlordAccountingEntryModelSchema,
  LandlordAccountingInvoiceModelSchema,
  LandlordAccountingModelSchema,
  LandlordChaseNoteModelSchema,
  LandlordCrmEntrySchema,
  LandlordDetailsModelSchema,
  LandlordLettingsInspectionModelSchema,
  LandlordMaintenanceCertificateModelSchema,
  LandlordMaintenanceJobModelSchema,
  LandlordMaintenanceJobNoteModelSchema,
  LandlordMaintenanceModelSchema,
  LandlordMaintenancePreferenceModelSchema,
  LandlordPhotoModelSchema,
  LandlordPhotoModelResultsSchema,
  LandlordProfitLossModelSchema,
  LandlordProfitLossRowModelSchema,
  LandlordProfitLossSectionModelSchema,
  LandlordRentArrearsModelSchema,
  LandlordRentOustandingItemSchema,
  LandlordSettingsModelSchema,
  LandlordSummaryModelSchema,
  LandlordSummaryTenancyModelSchema,
  LandlordTenancyModelSchema,
  LettingsLandlordDocumentSchema,
  ObjectSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    BranchModel: BranchModelSchema,
    BranchModelResults: BranchModelResultsSchema,
    KeyValuePairStringString: KeyValuePairStringStringSchema,
    LandlordAccountingEntryModel: LandlordAccountingEntryModelSchema,
    LandlordAccountingInvoiceModel: LandlordAccountingInvoiceModelSchema,
    LandlordAccountingModel: LandlordAccountingModelSchema,
    LandlordChaseNoteModel: LandlordChaseNoteModelSchema,
    LandlordCrmEntry: LandlordCrmEntrySchema,
    LandlordDetailsModel: LandlordDetailsModelSchema,
    LandlordLettingsInspectionModel: LandlordLettingsInspectionModelSchema,
    LandlordMaintenanceCertificateModel: LandlordMaintenanceCertificateModelSchema,
    LandlordMaintenanceJobModel: LandlordMaintenanceJobModelSchema,
    LandlordMaintenanceJobNoteModel: LandlordMaintenanceJobNoteModelSchema,
    LandlordMaintenanceModel: LandlordMaintenanceModelSchema,
    LandlordMaintenancePreferenceModel: LandlordMaintenancePreferenceModelSchema,
    LandlordPhotoModel: LandlordPhotoModelSchema,
    LandlordPhotoModelResults: LandlordPhotoModelResultsSchema,
    LandlordProfitLossModel: LandlordProfitLossModelSchema,
    LandlordProfitLossRowModel: LandlordProfitLossRowModelSchema,
    LandlordProfitLossSectionModel: LandlordProfitLossSectionModelSchema,
    LandlordRentArrearsModel: LandlordRentArrearsModelSchema,
    LandlordRentOustandingItem: LandlordRentOustandingItemSchema,
    LandlordSettingsModel: LandlordSettingsModelSchema,
    LandlordSummaryModel: LandlordSummaryModelSchema,
    LandlordSummaryTenancyModel: LandlordSummaryTenancyModelSchema,
    LandlordTenancyModel: LandlordTenancyModelSchema,
    LettingsLandlordDocument: LettingsLandlordDocumentSchema,
    Object: ObjectSchema,
  })
  .get('/v2/customer/:shortName/branch/branches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.BranchController_GetBranchesParams,
    query: V2Model.BranchController_GetBranchesQuery,
    response: { 200: 'BranchModelResults' },
    detail: {
      tags: ['BranchController'],
      summary: 'All branches defined for a company',
      operationId: 'BranchController_GetBranches',
    },
  })
  .get('/v2/customer/:shortName/branch/branches/:branchID', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomerByShortNameBranchBranchesByBranchIDParams,
    response: { 200: 'BranchModel' },
    detail: {
      tags: ['BranchController'],
      summary: 'Get a specific branch given its unique Object ID (OID)',
      operationId: 'getV2CustomerByShortNameBranchBranchesByBranchID',
    },
  })
  .get('/v2/customer/:shortName/landlord/accounting', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetAccountsParams,
    query: V2Model.LandlordController_GetAccountsQuery,
    response: { 200: 'LandlordAccountingModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get the accounting details for the landlord.',
      operationId: 'LandlordController_GetAccounts',
    },
  })
  .get('/v2/customer/:shortName/landlord/document', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetDocumentParams,
    query: V2Model.LandlordController_GetDocumentQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Download a Document',
      operationId: 'LandlordController_GetDocument',
    },
  })
  .get('/v2/customer/:shortName/landlord/inventory', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetInvetoryReportParams,
    query: V2Model.LandlordController_GetInvetoryReportQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Generate a Inventory PDF for a tenancy',
      operationId: 'LandlordController_GetInvetoryReport',
    },
  })
  .get('/v2/customer/:shortName/landlord/invoice', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetInvoiceParams,
    query: V2Model.LandlordController_GetInvoiceQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get an invoice pdf belonging to the landlord.',
      operationId: 'LandlordController_GetInvoice',
    },
  })
  .get('/v2/customer/:shortName/landlord/landlordcrmentries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetLandlordCrmEntriesParams,
    query: V2Model.LandlordController_GetLandlordCrmEntriesQuery,
    response: { 200: V2Model.LandlordController_GetLandlordCrmEntriesResponse200 },
    detail: {
      tags: ['LandlordController'],
      summary: "Retrieve landlord's CRM ID",
      operationId: 'LandlordController_GetLandlordCrmEntries',
    },
  })
  .get('/v2/customer/:shortName/landlord/maintenance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetMaintenanceJobsParams,
    query: V2Model.LandlordController_GetMaintenanceJobsQuery,
    response: { 200: 'LandlordMaintenanceModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get Active maintenance jobs.',
      operationId: 'LandlordController_GetMaintenanceJobs',
    },
  })
  .get('/v2/customer/:shortName/landlord/profitloss', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetProfitLossReportParams,
    query: V2Model.LandlordController_GetProfitLossReportQuery,
    response: { 200: 'LandlordProfitLossModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Generate a Profit and Loss Report',
      operationId: 'LandlordController_GetProfitLossReport',
    },
  })
  .get('/v2/customer/:shortName/landlord/rentarrears', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetRentArrearsParams,
    query: V2Model.LandlordController_GetRentArrearsQuery,
    response: { 200: 'LandlordRentArrearsModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Rent Arrears',
      operationId: 'LandlordController_GetRentArrears',
    },
  })
  .get('/v2/customer/:shortName/landlord/sas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetSASReportParams,
    query: V2Model.LandlordController_GetSASReportQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Generate a Self Assessment Tax Report',
      operationId: 'LandlordController_GetSASReport',
    },
  })
  .get('/v2/customer/:shortName/landlord/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetSettingsParams,
    query: V2Model.LandlordController_GetSettingsQuery,
    response: { 200: 'LandlordSettingsModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get contact details of all linked landlords.',
      operationId: 'LandlordController_GetSettings',
    },
  })
  .get('/v2/customer/:shortName/landlord/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetSummaryDetailsParams,
    query: V2Model.LandlordController_GetSummaryDetailsQuery,
    response: { 200: 'LandlordSummaryModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get the summary details for the landlord.',
      operationId: 'LandlordController_GetSummaryDetails',
    },
  })
  .get('/v2/customer/:shortName/landlord/tenancy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetTenancyParams,
    query: V2Model.LandlordController_GetTenancyQuery,
    response: { 200: 'LandlordTenancyModel' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Get tenancy details.',
      operationId: 'LandlordController_GetTenancy',
    },
  })
  .post(
    '/v2/customer/:shortName/landlord/tenancy/maintenance/preference',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2Model.LandlordController_CreateMaintenancePreferenceParams,
      query: V2Model.LandlordController_CreateMaintenancePreferenceQuery,
      response: { 200: V2Model.LandlordController_CreateMaintenancePreferenceResponse200 },
      detail: {
        tags: ['LandlordController'],
        summary: 'Post tenancy maintenance preferences:-',
        operationId: 'LandlordController_CreateMaintenancePreference',
      },
    },
  )
  .get('/v2/customer/:shortName/landlord/tenancyagreement', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.LandlordController_GetTenancyAgreementReportParams,
    query: V2Model.LandlordController_GetTenancyAgreementReportQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['LandlordController'],
      summary: 'Generate a Tenancy Agreement Copy (PDF)',
      operationId: 'LandlordController_GetTenancyAgreementReport',
    },
  })
  .get('/v2/customer/:shortName/photo/download', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.PhotoController_GetPhotoDownloadParams,
    query: V2Model.PhotoController_GetPhotoDownloadQuery,
    response: { 200: 'Object' },
    detail: {
      tags: ['PhotoController'],
      summary: 'Downloads the photo of a property given the photo ID.',
      operationId: 'PhotoController_GetPhotoDownload',
    },
  })
  .get('/v2/customer/:shortName/property/:propertyID/photos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.PropertyController_GetPropertiesPhotosParams,
    query: V2Model.PropertyController_GetPropertiesPhotosQuery,
    response: { 200: 'LandlordPhotoModelResults' },
    detail: {
      tags: ['PropertyController'],
      summary: 'A collection showing all the photos linked to a specific block, property or room',
      operationId: 'PropertyController_GetPropertiesPhotos',
    },
  })
  .get('/v2/customer/:shortName/session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_GetSessionInfoParams,
    query: V2Model.SessionController_GetSessionInfoQuery,
    response: { 200: V2Model.SessionController_GetSessionInfoResponse200 },
    detail: {
      tags: ['SessionController'],
      summary: 'Gets information about the currently logged on customer.',
      operationId: 'SessionController_GetSessionInfo',
    },
  })
  .post('/v2/customer/:shortName/session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_LoginParams,
    query: V2Model.SessionController_LoginQuery,
    response: { 200: V2Model.SessionController_LoginResponse200 },
    detail: {
      tags: ['SessionController'],
      summary: 'Login as a customer given their username and password.',
      operationId: 'SessionController_Login',
    },
  })
  .delete('/v2/customer/:shortName/session', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_LogoutParams,
    query: V2Model.SessionController_LogoutQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['SessionController'],
      summary: 'Logout a customer previously logged in via the Login endpoint.',
      operationId: 'SessionController_Logout',
    },
  })
  .post('/v2/customer/:shortName/session/createlandlordlogin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_CreateLandlordLoginParams,
    query: V2Model.SessionController_CreateLandlordLoginQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['SessionController'],
      summary: 'Send a request to the in-tray to create a landlord login.',
      operationId: 'SessionController_CreateLandlordLogin',
    },
  })
  .put('/v2/customer/:shortName/session/password', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_ChangePasswordParams,
    query: V2Model.SessionController_ChangePasswordQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['SessionController'],
      summary: 'Change the password of a customer given their existing and new password.',
      operationId: 'SessionController_ChangePassword',
    },
  })
  .post('/v2/customer/:shortName/session/resetpassword', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.SessionController_ResetPasswordParams,
    query: V2Model.SessionController_ResetPasswordQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['SessionController'],
      summary: "Reset the customer's password. An email will be sent out to reset.",
      operationId: 'SessionController_ResetPassword',
    },
  })
