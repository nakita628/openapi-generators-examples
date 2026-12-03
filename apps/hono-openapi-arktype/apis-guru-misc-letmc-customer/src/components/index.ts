import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
})
  .describe('Defines a single branch of a client.')
  .configure({ ref: 'BranchModel' })

export type BranchModel = typeof BranchModelSchema.infer

export const BranchModelResultsSchema = type({
  'Count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results available for all pages',
  ),
  'Data?': type(BranchModelSchema)
    .array()
    .describe('The resulting data returned from the paged query range'),
})
  .describe('Holds results from a paged query returning BranchModel values')
  .configure({ ref: 'BranchModelResults' })

export type BranchModelResults = typeof BranchModelResultsSchema.infer

export const KeyValuePairStringStringSchema = type({
  'key?': 'string',
  'value?': 'string',
}).configure({ ref: 'KeyValuePair_String_String_' })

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
})
  .describe('Landlord Accounting - Finance Entry')
  .configure({ ref: 'LandlordAccountingEntryModel' })

export type LandlordAccountingEntryModel = typeof LandlordAccountingEntryModelSchema.infer

export const LandlordAccountingInvoiceModelSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Payment Date'),
  'InvoiceID?': type('string').describe('Transaction Number'),
  'IsMaintenanceInvoice?': type('boolean').describe(
    'Does this invoice contain contractor payments?',
  ),
})
  .describe('Invoices')
  .configure({ ref: 'LandlordAccountingInvoiceModel' })

export type LandlordAccountingInvoiceModel = typeof LandlordAccountingInvoiceModelSchema.infer

export const LandlordAccountingModelSchema = type({
  'AccountBalance?': type('number').describe('Account Balance'),
  'LastPayment?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last Payment Made'),
  'PaymentHistory?': type(LandlordAccountingEntryModelSchema).array().describe('Payment History'),
  'Statements?': type(LandlordAccountingInvoiceModelSchema).array().describe('Statements'),
})
  .describe('Landlord Accounting')
  .configure({ ref: 'LandlordAccountingModel' })

export type LandlordAccountingModel = typeof LandlordAccountingModelSchema.infer

export const LandlordChaseNoteModelSchema = type({
  'Date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created Date'),
  'Note?': type('string').describe('Note.'),
  'NoteType?': type('string').describe('Note Type'),
  'TenantID?': type('string').describe('Tenant'),
})
  .describe('Landlord Arrears Chase Note.')
  .configure({ ref: 'LandlordChaseNoteModel' })

export type LandlordChaseNoteModel = typeof LandlordChaseNoteModelSchema.infer

export const LandlordCrmEntrySchema = type({
  'BranchID?': 'string',
  'GlobalReference?': 'string',
  'Name?': 'string',
  'OID?': 'string',
})
  .describe('Class for Landlord CRM Entries')
  .configure({ ref: 'LandlordCrmEntry' })

export type LandlordCrmEntry = typeof LandlordCrmEntrySchema.infer

export const LandlordDetailsModelSchema = type({
  'Address?': type('string').describe('Address'),
  'Email?': type('string').describe('Email'),
  'GlobalReference?': type('string').describe('User Friendly ID'),
  'ID?': type('string').describe('ID'),
  'Mobile?': type('string').describe('Mobile'),
  'Name?': type('string').describe('Name'),
  'Phone?': type('string').describe('Phone'),
})
  .describe('Landlord Details')
  .configure({ ref: 'LandlordDetailsModel' })

export type LandlordDetailsModel = typeof LandlordDetailsModelSchema.infer

export const LandlordLettingsInspectionModelSchema = type({
  'InspectionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('InspectionDate'),
  'Notes?': type('string').describe('Notes'),
})
  .describe('Lettings Inspection')
  .configure({ ref: 'LandlordLettingsInspectionModel' })

export type LandlordLettingsInspectionModel = typeof LandlordLettingsInspectionModelSchema.infer

export const LettingsLandlordDocumentSchema = type({
  'FileName?': type('string').describe('File Name'),
  'FileSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File Size Bytes',
  ),
  'ID?': type('string').describe('ID'),
  'MIMEType?': type('string').describe('MIME Type'),
  'Note?': type('string').describe('Document Note'),
})
  .describe('Document details.')
  .configure({ ref: 'LettingsLandlordDocument' })

export type LettingsLandlordDocument = typeof LettingsLandlordDocumentSchema.infer

export const LandlordMaintenanceCertificateModelSchema = type({
  'Due?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Due'),
  'Files?': type(LettingsLandlordDocumentSchema).array().describe('Files'),
  'Status?': type('string').describe('Status.'),
  'Type?': type('string').describe('Type'),
})
  .describe('Maintenance Certificate')
  .configure({ ref: 'LandlordMaintenanceCertificateModel' })

export type LandlordMaintenanceCertificateModel =
  typeof LandlordMaintenanceCertificateModelSchema.infer

export const LandlordMaintenanceJobNoteModelSchema = type({
  'CreatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created At:-'),
  'NoteContents?': type('string').describe('Note Contents:-'),
  'OID?': type('string').describe('Job ID:-'),
})
  .describe('Maintenance Job Note Helper Model:-')
  .configure({ ref: 'LandlordMaintenanceJobNoteModel' })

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
})
  .describe('Maintenance Job')
  .configure({ ref: 'LandlordMaintenanceJobModel' })

export type LandlordMaintenanceJobModel = typeof LandlordMaintenanceJobModelSchema.infer

export const LandlordMaintenanceModelSchema = type({
  'Jobs?': type(LandlordMaintenanceJobModelSchema).array().describe('Maintenance Jobs.'),
})
  .describe('Landlord Maintenance')
  .configure({ ref: 'LandlordMaintenanceModel' })

export type LandlordMaintenanceModel = typeof LandlordMaintenanceModelSchema.infer

export const LandlordMaintenancePreferenceModelSchema = type({
  'Name?': type('string').describe('Name'),
  'Notes?': type('string').describe('Notes.'),
  'Type?': type('string').describe('Type'),
})
  .describe('Maintenance Preference')
  .configure({ ref: 'LandlordMaintenancePreferenceModel' })

export type LandlordMaintenancePreferenceModel =
  typeof LandlordMaintenancePreferenceModelSchema.infer

export const LandlordPhotoModelSchema = type({
  'ETag?': type('string').describe('A unique identifier defining the object and change revision.'),
  'FileName?': type('string').describe('The file name.'),
  'OID?': type('string').describe('The unique Object ID (OID).'),
  'PhotoType?': type("'Photo' | 'Map' | 'FloorPlan' | 'SiteMap' | 'AerialPhoto'").describe(
    'The photo type.',
  ),
})
  .describe('Stores a photo related to a property structure.')
  .configure({ ref: 'LandlordPhotoModel' })

export type LandlordPhotoModel = typeof LandlordPhotoModelSchema.infer

export const LandlordPhotoModelResultsSchema = type({
  'Count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of results available for all pages',
  ),
  'Data?': type(LandlordPhotoModelSchema)
    .array()
    .describe('The resulting data returned from the paged query range'),
})
  .describe('Holds results from a paged query returning LandlordPhotoModel values')
  .configure({ ref: 'LandlordPhotoModelResults' })

export type LandlordPhotoModelResults = typeof LandlordPhotoModelResultsSchema.infer

export const LandlordProfitLossRowModelSchema = type({
  'MonthTotals?': type(KeyValuePairStringStringSchema).array().describe('Month Totals'),
  'NominalCode?': type('string').describe('Nominal Code'),
  'Title?': type('string').describe('Title of the values.'),
  'Total?': type('string').describe('Total for all months.'),
})
  .describe('Class for a group of entries.')
  .configure({ ref: 'LandlordProfitLossRowModel' })

export type LandlordProfitLossRowModel = typeof LandlordProfitLossRowModelSchema.infer

export const LandlordProfitLossSectionModelSchema = type({
  'Rows?': type(LandlordProfitLossRowModelSchema).array().describe('Rows.'),
})
  .describe('Class for a group of entries.')
  .configure({ ref: 'LandlordProfitLossSectionModel' })

export type LandlordProfitLossSectionModel = typeof LandlordProfitLossSectionModelSchema.infer

export const LandlordProfitLossModelSchema = type({
  'DirectCosts?': LandlordProfitLossSectionModelSchema,
  'GrossProfitLoss?': LandlordProfitLossSectionModelSchema,
  'Income?': LandlordProfitLossSectionModelSchema,
})
  .describe('Class to represent proffit loss report.')
  .configure({ ref: 'LandlordProfitLossModel' })

export type LandlordProfitLossModel = typeof LandlordProfitLossModelSchema.infer

export const LandlordRentOustandingItemSchema = type({
  'DebtDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Days since the tenant went into arrears',
  ),
  'OutstandingRent?': type('number').describe('Outstanding Rent'),
  'Property?': type('string').describe('Property'),
  'Tenant?': type('string').describe('Tenant'),
  'TenantID?': type('string').describe('TenantID'),
})
  .describe('Outstanding Rent')
  .configure({ ref: 'LandlordRentOustandingItem' })

export type LandlordRentOustandingItem = typeof LandlordRentOustandingItemSchema.infer

export const LandlordRentArrearsModelSchema = type({
  'ChaseNotes?': type(LandlordChaseNoteModelSchema).array().describe('Chase Notes'),
  'RentCollected?': type('number').describe('Rent Collected'),
  'RentOutstanding?': type(LandlordRentOustandingItemSchema).array().describe('Outstanding Rent'),
  'TotalRentArrears?': type('number').describe('Rent Arrears'),
})
  .describe('Landlord Rent Arrears.')
  .configure({ ref: 'LandlordRentArrearsModel' })

export type LandlordRentArrearsModel = typeof LandlordRentArrearsModelSchema.infer

export const LandlordSettingsModelSchema = type({
  'LinkedAccounts?': type(LandlordDetailsModelSchema).array().describe('Linked Accounts'),
})
  .describe('Landlord Settings')
  .configure({ ref: 'LandlordSettingsModel' })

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
})
  .describe('Landlord Summary - Landing Page.')
  .configure({ ref: 'LandlordSummaryTenancyModel' })

export type LandlordSummaryTenancyModel = typeof LandlordSummaryTenancyModelSchema.infer

export const LandlordSummaryModelSchema = type({
  'AccountBalance?': type('number').describe('Account Balance'),
  'LastPayment?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last Payment Made'),
  'Tenancies?': type(LandlordSummaryTenancyModelSchema).array().describe('Tenancies'),
  'TotalRentArrears?': type('number').describe('Rent Arrears'),
})
  .describe('Landlord Summary - Landing Page.')
  .configure({ ref: 'LandlordSummaryModel' })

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
})
  .describe('Landlord Tenancy Model.')
  .configure({ ref: 'LandlordTenancyModel' })

export type LandlordTenancyModel = typeof LandlordTenancyModelSchema.infer

export const ObjectSchema = type({}).configure({ ref: 'Object' })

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
