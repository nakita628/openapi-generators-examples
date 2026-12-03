import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BranchModelSchema = type({
  'Address1?': type('string').describe('Branch address line 1.'),
  'Address2?': type('string').describe('Branch address line 2.'),
  'Address3?': type('string').describe('Branch address line 3.'),
  'Address4?': type('string').describe('Branch address line 4.'),
  'CompanyName?': type('string').describe(
    'The relevant company name, if not the one specified on the branch then the one on company.',
  ),
  'County?': type('string').describe('County'),
  'EMailAddress?': type('string').describe('Branch email address.'),
  'ETag?': type('string').describe('A unique identifier defining the object and change revision.'),
  'FaxPhone?': type('string').describe('Branch fax phone number.'),
  'LandPhone?': type('string').describe('Branch land phone number.'),
  'Name?': type('string').describe('The branch name.'),
  'OID?': type('string').describe('The unique Object ID (OID).'),
  'Postcode?': type('string').describe('Branch address postcode.'),
  'WebAddress?': type('string').describe('Branch web address.'),
}).describe('Defines a single branch of a client.')

export type BranchModel = typeof BranchModelSchema.infer

export const BranchModelResultsSchema = type({
  'Count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results available for all pages',
  ),
  'Data?': type(BranchModelSchema)
    .array()
    .describe('The resulting data returned from the paged query range'),
}).describe('Holds results from a paged query returning BranchModel values')

export type BranchModelResults = typeof BranchModelResultsSchema.infer

export const KeyValuePairStringStringSchema = type({ 'key?': 'string', 'value?': 'string' })

export type KeyValuePairStringString = typeof KeyValuePairStringStringSchema.infer

export const LandlordAccountingEntryModelSchema = type({
  'Amount?': type('number').describe('Amount'),
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Payment Date'),
  'Description?': type('string').describe('Description.'),
  'TransactionNumber?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Transaction Number'),
}).describe('Landlord Accounting - Finance Entry')

export type LandlordAccountingEntryModel = typeof LandlordAccountingEntryModelSchema.infer

export const LandlordAccountingInvoiceModelSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Payment Date'),
  'InvoiceID?': type('string').describe('Transaction Number'),
  'IsMaintenanceInvoice?': type('boolean').describe(
    'Does this invoice contain contractor payments?',
  ),
}).describe('Invoices')

export type LandlordAccountingInvoiceModel = typeof LandlordAccountingInvoiceModelSchema.infer

export const LandlordAccountingModelSchema = type({
  'AccountBalance?': type('number').describe('Account Balance'),
  'LastPayment?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last Payment Made'),
  'PaymentHistory?': type(LandlordAccountingEntryModelSchema).array().describe('Payment History'),
  'Statements?': type(LandlordAccountingInvoiceModelSchema).array().describe('Statements'),
}).describe('Landlord Accounting')

export type LandlordAccountingModel = typeof LandlordAccountingModelSchema.infer

export const LandlordChaseNoteModelSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created Date'),
  'Note?': type('string').describe('Note.'),
  'NoteType?': type('string').describe('Note Type'),
  'TenantID?': type('string').describe('Tenant'),
}).describe('Landlord Arrears Chase Note.')

export type LandlordChaseNoteModel = typeof LandlordChaseNoteModelSchema.infer

export const LandlordCrmEntrySchema = type({
  'BranchID?': 'string',
  'GlobalReference?': 'string',
  'Name?': 'string',
  'OID?': 'string',
}).describe('Class for Landlord CRM Entries')

export type LandlordCrmEntry = typeof LandlordCrmEntrySchema.infer

export const LandlordDetailsModelSchema = type({
  'Address?': type('string').describe('Address'),
  'Email?': type('string').describe('Email'),
  'GlobalReference?': type('string').describe('User Friendly ID'),
  'ID?': type('string').describe('ID'),
  'Mobile?': type('string').describe('Mobile'),
  'Name?': type('string').describe('Name'),
  'Phone?': type('string').describe('Phone'),
}).describe('Landlord Details')

export type LandlordDetailsModel = typeof LandlordDetailsModelSchema.infer

export const LandlordLettingsInspectionModelSchema = type({
  'InspectionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('InspectionDate'),
  'Notes?': type('string').describe('Notes'),
}).describe('Lettings Inspection')

export type LandlordLettingsInspectionModel = typeof LandlordLettingsInspectionModelSchema.infer

export const LettingsLandlordDocumentSchema = type({
  'FileName?': type('string').describe('File Name'),
  'FileSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File Size Bytes',
  ),
  'ID?': type('string').describe('ID'),
  'MIMEType?': type('string').describe('MIME Type'),
  'Note?': type('string').describe('Document Note'),
}).describe('Document details.')

export type LettingsLandlordDocument = typeof LettingsLandlordDocumentSchema.infer

export const LandlordMaintenanceCertificateModelSchema = type({
  'Due?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Due'),
  'Files?': type(LettingsLandlordDocumentSchema).array().describe('Files'),
  'Status?': type('string').describe('Status.'),
  'Type?': type('string').describe('Type'),
}).describe('Maintenance Certificate')

export type LandlordMaintenanceCertificateModel =
  typeof LandlordMaintenanceCertificateModelSchema.infer

export const LandlordMaintenanceJobNoteModelSchema = type({
  'CreatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created At:-'),
  'NoteContents?': type('string').describe('Note Contents:-'),
  'OID?': type('string').describe('Job ID:-'),
}).describe('Maintenance Job Note Helper Model:-')

export type LandlordMaintenanceJobNoteModel = typeof LandlordMaintenanceJobNoteModelSchema.infer

export const LandlordMaintenanceJobModelSchema = type({
  'AssignedTo?': type('string').describe('AssignedTo'),
  'ClosedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Job Closed Date:-'),
  'Description?': type('string').describe('Description'),
  'MaintenanceNotes?': type(LandlordMaintenanceJobNoteModelSchema).array(),
  'Property?': type('string').describe('Property'),
  'Reported?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Reported'),
  'Status?': type('string').describe('Status'),
}).describe('Maintenance Job')

export type LandlordMaintenanceJobModel = typeof LandlordMaintenanceJobModelSchema.infer

export const LandlordMaintenanceModelSchema = type({
  'Jobs?': type(LandlordMaintenanceJobModelSchema).array().describe('Maintenance Jobs.'),
}).describe('Landlord Maintenance')

export type LandlordMaintenanceModel = typeof LandlordMaintenanceModelSchema.infer

export const LandlordMaintenancePreferenceModelSchema = type({
  'Name?': type('string').describe('Name'),
  'Notes?': type('string').describe('Notes.'),
  'Type?': type('string').describe('Type'),
}).describe('Maintenance Preference')

export type LandlordMaintenancePreferenceModel =
  typeof LandlordMaintenancePreferenceModelSchema.infer

export const LandlordPhotoModelSchema = type({
  'ETag?': type('string').describe('A unique identifier defining the object and change revision.'),
  'FileName?': type('string').describe('The file name.'),
  'OID?': type('string').describe('The unique Object ID (OID).'),
  'PhotoType?': type("'Photo' | 'Map' | 'FloorPlan' | 'SiteMap' | 'AerialPhoto'").describe(
    'The photo type.',
  ),
}).describe('Stores a photo related to a property structure.')

export type LandlordPhotoModel = typeof LandlordPhotoModelSchema.infer

export const LandlordPhotoModelResultsSchema = type({
  'Count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results available for all pages',
  ),
  'Data?': type(LandlordPhotoModelSchema)
    .array()
    .describe('The resulting data returned from the paged query range'),
}).describe('Holds results from a paged query returning LandlordPhotoModel values')

export type LandlordPhotoModelResults = typeof LandlordPhotoModelResultsSchema.infer

export const LandlordProfitLossRowModelSchema = type({
  'MonthTotals?': type(KeyValuePairStringStringSchema).array().describe('Month Totals'),
  'NominalCode?': type('string').describe('Nominal Code'),
  'Title?': type('string').describe('Title of the values.'),
  'Total?': type('string').describe('Total for all months.'),
}).describe('Class for a group of entries.')

export type LandlordProfitLossRowModel = typeof LandlordProfitLossRowModelSchema.infer

export const LandlordProfitLossSectionModelSchema = type({
  'Rows?': type(LandlordProfitLossRowModelSchema).array().describe('Rows.'),
}).describe('Class for a group of entries.')

export type LandlordProfitLossSectionModel = typeof LandlordProfitLossSectionModelSchema.infer

export const LandlordProfitLossModelSchema = type({
  'DirectCosts?': LandlordProfitLossSectionModelSchema,
  'GrossProfitLoss?': LandlordProfitLossSectionModelSchema,
  'Income?': LandlordProfitLossSectionModelSchema,
}).describe('Class to represent proffit loss report.')

export type LandlordProfitLossModel = typeof LandlordProfitLossModelSchema.infer

export const LandlordRentOustandingItemSchema = type({
  'DebtDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Days since the tenant went into arrears',
  ),
  'OutstandingRent?': type('number').describe('Outstanding Rent'),
  'Property?': type('string').describe('Property'),
  'Tenant?': type('string').describe('Tenant'),
  'TenantID?': type('string').describe('TenantID'),
}).describe('Outstanding Rent')

export type LandlordRentOustandingItem = typeof LandlordRentOustandingItemSchema.infer

export const LandlordRentArrearsModelSchema = type({
  'ChaseNotes?': type(LandlordChaseNoteModelSchema).array().describe('Chase Notes'),
  'RentCollected?': type('number').describe('Rent Collected'),
  'RentOutstanding?': type(LandlordRentOustandingItemSchema).array().describe('Outstanding Rent'),
  'TotalRentArrears?': type('number').describe('Rent Arrears'),
}).describe('Landlord Rent Arrears.')

export type LandlordRentArrearsModel = typeof LandlordRentArrearsModelSchema.infer

export const LandlordSettingsModelSchema = type({
  'LinkedAccounts?': type(LandlordDetailsModelSchema).array().describe('Linked Accounts'),
}).describe('Landlord Settings')

export type LandlordSettingsModel = typeof LandlordSettingsModelSchema.infer

export const LandlordSummaryTenancyModelSchema = type({
  'Bond?': type('number').describe('Bomd'),
  'BranchID?': type('string').describe('The Tenancy Branch ID'),
  'Description?': type('string').describe('Description.'),
  'GlobalReference?': type('string').describe('User Friendly ID'),
  'ID?': type('string').describe('ID'),
  'MaintenanceJobs?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maintenance Jobs.',
  ),
  'ManagedRent?': type('boolean').describe('State of the tenancy'),
  'PropertyAddress?': type('string').describe('Display Property Address'),
  'Rent?': type('string').describe('Rent'),
  'RentArrears?': type('number').describe('Rent Arrears'),
  'RentCollected?': type('number').describe('Rent Arrears'),
  'TenancyProperty?': type('string').describe('Tenancy Property'),
  'TenancyState?': type('string').describe('State of the tenancy'),
}).describe('Landlord Summary - Landing Page.')

export type LandlordSummaryTenancyModel = typeof LandlordSummaryTenancyModelSchema.infer

export const LandlordSummaryModelSchema = type({
  'AccountBalance?': type('number').describe('Account Balance'),
  'LastPayment?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last Payment Made'),
  'Tenancies?': type(LandlordSummaryTenancyModelSchema).array().describe('Tenancies'),
  'TotalRentArrears?': type('number').describe('Rent Arrears'),
}).describe('Landlord Summary - Landing Page.')

export type LandlordSummaryModel = typeof LandlordSummaryModelSchema.infer

export const LandlordTenancyModelSchema = type({
  'ActualEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Actual End Date'),
  'Beds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Beds'),
  'Bond?': type('number').describe('Bond'),
  'BranchID?': type('string').describe('The tenancy branch ID:-'),
  'Certificates?': type(LandlordMaintenanceCertificateModelSchema)
    .array()
    .describe('Maintenance Certificates.'),
  'Documents?': type(LettingsLandlordDocumentSchema).array().describe('Tenancy documents:-'),
  'FixedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Fixed Date'),
  'GlobalReference?': type('string').describe('User Friendly ID'),
  'ID?': type('string').describe('ID'),
  'Inspections?': type(LandlordLettingsInspectionModelSchema).array().describe('Inspections'),
  'ManagedRent?': type('boolean').describe('State of the tenancy'),
  'Preferences?': type(LandlordMaintenancePreferenceModelSchema)
    .array()
    .describe('Maintenance Preferences.'),
  'PreviousRentAmount?': type('number').describe('Previous Rent Amount'),
  'PropertyAddress?': type('string').describe('Display Property Address'),
  'Rent?': type('string').describe('Rent'),
  'RentAmount?': type('number').describe('Rent Amount'),
  'StartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start Date'),
  'TenancyProperty?': type('string').describe('Tenancy Property'),
  'TenancyState?': type('string').describe('State of the tenancy'),
  'Tenants?': type('string[]').describe('Tenants'),
}).describe('Landlord Tenancy Model.')

export type LandlordTenancyModel = typeof LandlordTenancyModelSchema.infer

export const ObjectSchema = type({})

export type Object = typeof ObjectSchema.infer

export const ApiKeySecurityScheme = {
  description: 'ApiKey Authentication',
  in: 'header',
  name: 'ApiKey',
  type: 'apiKey',
}
export const BasicSecurityScheme = {
  description: 'Basic HTTP Authentication',
  scheme: 'basic',
  type: 'http',
}

export const getV2CustomerShortNameBranchBranchesHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BranchModelResultsSchema['~standard'] },
})

export const getV2CustomerShortNameBranchBranchesBranchIDHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string', branchID: 'string' })['~standard'] },
  response: { '~standard': BranchModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordAccountingHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordAccountingModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordDocumentHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', ID: 'string' })['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordInventoryHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', tenancyID: 'string' })['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordInvoiceHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', invoiceID: 'string' })['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordLandlordcrmentriesHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': type(LandlordCrmEntrySchema).array()['~standard'] },
})

export const getV2CustomerShortNameLandlordMaintenanceHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordMaintenanceModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordProfitlossHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordProfitLossModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordRentarrearsHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordRentArrearsModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordSasHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      yearEnd: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordSettingsHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordSettingsModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordSummaryHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': LandlordSummaryModelSchema['~standard'] },
})

export const getV2CustomerShortNameLandlordTenancyHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', tenancyID: 'string' })['~standard'] },
  response: { '~standard': LandlordTenancyModelSchema['~standard'] },
})

export const postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({ token: 'string', tenancyID: 'string', name: 'string', notes: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getV2CustomerShortNameLandlordTenancyagreementHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string', tenancyID: 'string' })['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNamePhotoDownloadHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      photoID: 'string',
      'width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getV2CustomerShortNamePropertyPropertyIDPhotosHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string', propertyID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      token: 'string',
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LandlordPhotoModelResultsSchema['~standard'] },
})

export const getV2CustomerShortNameSessionHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const postV2CustomerShortNameSessionHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ username: 'string', password: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

export const deleteV2CustomerShortNameSessionHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postV2CustomerShortNameSessionCreatelandlordloginHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      email: 'string',
      title: 'string',
      forename: 'string',
      surname: 'string',
      propertyAddress: 'string',
      contactDetails: 'string',
      'branchID?': 'string',
    })['~standard'],
  },
})

export const putV2CustomerShortNameSessionPasswordHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: {
    '~standard': type({ token: 'string', oldPassword: 'string', newPassword: 'string' })[
      '~standard'
    ],
  },
})

export const postV2CustomerShortNameSessionResetpasswordHandler = defineHandler({
  param: { '~standard': type({ shortName: 'string' })['~standard'] },
  query: { '~standard': type({ email: 'string' })['~standard'] },
})
