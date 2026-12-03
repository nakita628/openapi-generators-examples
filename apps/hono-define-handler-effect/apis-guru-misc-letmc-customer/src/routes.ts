import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BranchModelSchema = Schema.Struct({
  Address1: Schema.optionalKey(Schema.String.annotate({ description: 'Branch address line 1.' })),
  Address2: Schema.optionalKey(Schema.String.annotate({ description: 'Branch address line 2.' })),
  Address3: Schema.optionalKey(Schema.String.annotate({ description: 'Branch address line 3.' })),
  Address4: Schema.optionalKey(Schema.String.annotate({ description: 'Branch address line 4.' })),
  CompanyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relevant company name, if not the one specified on the branch then the one on company.',
    }),
  ),
  County: Schema.optionalKey(Schema.String.annotate({ description: 'County' })),
  EMailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Branch email address.' }),
  ),
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier defining the object and change revision.',
    }),
  ),
  FaxPhone: Schema.optionalKey(Schema.String.annotate({ description: 'Branch fax phone number.' })),
  LandPhone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Branch land phone number.' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The branch name.' })),
  OID: Schema.optionalKey(Schema.String.annotate({ description: 'The unique Object ID (OID).' })),
  Postcode: Schema.optionalKey(Schema.String.annotate({ description: 'Branch address postcode.' })),
  WebAddress: Schema.optionalKey(Schema.String.annotate({ description: 'Branch web address.' })),
}).annotate({ description: 'Defines a single branch of a client.' })

export type BranchModel = Schema.Schema.Type<typeof BranchModelSchema>

export const BranchModelResultsSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of results available for all pages',
    }),
  ),
  Data: Schema.optionalKey(
    Schema.Array(BranchModelSchema).annotate({
      description: 'The resulting data returned from the paged query range',
    }),
  ),
}).annotate({ description: 'Holds results from a paged query returning BranchModel values' })

export type BranchModelResults = Schema.Schema.Type<typeof BranchModelResultsSchema>

export const KeyValuePairStringStringSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type KeyValuePairStringString = Schema.Schema.Type<typeof KeyValuePairStringStringSchema>

export const LandlordAccountingEntryModelSchema = Schema.Struct({
  Amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Payment Date' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  TransactionNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Transaction Number' }),
  ),
}).annotate({ description: 'Landlord Accounting - Finance Entry' })

export type LandlordAccountingEntryModel = Schema.Schema.Type<
  typeof LandlordAccountingEntryModelSchema
>

export const LandlordAccountingInvoiceModelSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Payment Date' }),
  ),
  InvoiceID: Schema.optionalKey(Schema.String.annotate({ description: 'Transaction Number' })),
  IsMaintenanceInvoice: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Does this invoice contain contractor payments?' }),
  ),
}).annotate({ description: 'Invoices' })

export type LandlordAccountingInvoiceModel = Schema.Schema.Type<
  typeof LandlordAccountingInvoiceModelSchema
>

export const LandlordAccountingModelSchema = Schema.Struct({
  AccountBalance: Schema.optionalKey(Schema.Number.annotate({ description: 'Account Balance' })),
  LastPayment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last Payment Made' }),
  ),
  PaymentHistory: Schema.optionalKey(
    Schema.Array(LandlordAccountingEntryModelSchema).annotate({ description: 'Payment History' }),
  ),
  Statements: Schema.optionalKey(
    Schema.Array(LandlordAccountingInvoiceModelSchema).annotate({ description: 'Statements' }),
  ),
}).annotate({ description: 'Landlord Accounting' })

export type LandlordAccountingModel = Schema.Schema.Type<typeof LandlordAccountingModelSchema>

export const LandlordChaseNoteModelSchema = Schema.Struct({
  Date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created Date' }),
  ),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Note.' })),
  NoteType: Schema.optionalKey(Schema.String.annotate({ description: 'Note Type' })),
  TenantID: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
}).annotate({ description: 'Landlord Arrears Chase Note.' })

export type LandlordChaseNoteModel = Schema.Schema.Type<typeof LandlordChaseNoteModelSchema>

export const LandlordCrmEntrySchema = Schema.Struct({
  BranchID: Schema.optionalKey(Schema.String),
  GlobalReference: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  OID: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Class for Landlord CRM Entries' })

export type LandlordCrmEntry = Schema.Schema.Type<typeof LandlordCrmEntrySchema>

export const LandlordDetailsModelSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Address' })),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Email' })),
  GlobalReference: Schema.optionalKey(Schema.String.annotate({ description: 'User Friendly ID' })),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'ID' })),
  Mobile: Schema.optionalKey(Schema.String.annotate({ description: 'Mobile' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  Phone: Schema.optionalKey(Schema.String.annotate({ description: 'Phone' })),
}).annotate({ description: 'Landlord Details' })

export type LandlordDetailsModel = Schema.Schema.Type<typeof LandlordDetailsModelSchema>

export const LandlordLettingsInspectionModelSchema = Schema.Struct({
  InspectionDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'InspectionDate' }),
  ),
  Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes' })),
}).annotate({ description: 'Lettings Inspection' })

export type LandlordLettingsInspectionModel = Schema.Schema.Type<
  typeof LandlordLettingsInspectionModelSchema
>

export const LettingsLandlordDocumentSchema = Schema.Struct({
  FileName: Schema.optionalKey(Schema.String.annotate({ description: 'File Name' })),
  FileSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'File Size Bytes' }),
  ),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'ID' })),
  MIMEType: Schema.optionalKey(Schema.String.annotate({ description: 'MIME Type' })),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Document Note' })),
}).annotate({ description: 'Document details.' })

export type LettingsLandlordDocument = Schema.Schema.Type<typeof LettingsLandlordDocumentSchema>

export const LandlordMaintenanceCertificateModelSchema = Schema.Struct({
  Due: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Due' }),
  ),
  Files: Schema.optionalKey(
    Schema.Array(LettingsLandlordDocumentSchema).annotate({ description: 'Files' }),
  ),
  Status: Schema.optionalKey(Schema.String.annotate({ description: 'Status.' })),
  Type: Schema.optionalKey(Schema.String.annotate({ description: 'Type' })),
}).annotate({ description: 'Maintenance Certificate' })

export type LandlordMaintenanceCertificateModel = Schema.Schema.Type<
  typeof LandlordMaintenanceCertificateModelSchema
>

export const LandlordMaintenanceJobNoteModelSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created At:-' }),
  ),
  NoteContents: Schema.optionalKey(Schema.String.annotate({ description: 'Note Contents:-' })),
  OID: Schema.optionalKey(Schema.String.annotate({ description: 'Job ID:-' })),
}).annotate({ description: 'Maintenance Job Note Helper Model:-' })

export type LandlordMaintenanceJobNoteModel = Schema.Schema.Type<
  typeof LandlordMaintenanceJobNoteModelSchema
>

export const LandlordMaintenanceJobModelSchema = Schema.Struct({
  AssignedTo: Schema.optionalKey(Schema.String.annotate({ description: 'AssignedTo' })),
  ClosedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Job Closed Date:-', readOnly: true }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Description' })),
  MaintenanceNotes: Schema.optionalKey(Schema.Array(LandlordMaintenanceJobNoteModelSchema)),
  Property: Schema.optionalKey(Schema.String.annotate({ description: 'Property' })),
  Reported: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Reported' }),
  ),
  Status: Schema.optionalKey(Schema.String.annotate({ description: 'Status' })),
}).annotate({ description: 'Maintenance Job' })

export type LandlordMaintenanceJobModel = Schema.Schema.Type<
  typeof LandlordMaintenanceJobModelSchema
>

export const LandlordMaintenanceModelSchema = Schema.Struct({
  Jobs: Schema.optionalKey(
    Schema.Array(LandlordMaintenanceJobModelSchema).annotate({ description: 'Maintenance Jobs.' }),
  ),
}).annotate({ description: 'Landlord Maintenance' })

export type LandlordMaintenanceModel = Schema.Schema.Type<typeof LandlordMaintenanceModelSchema>

export const LandlordMaintenancePreferenceModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  Notes: Schema.optionalKey(Schema.String.annotate({ description: 'Notes.' })),
  Type: Schema.optionalKey(Schema.String.annotate({ description: 'Type' })),
}).annotate({ description: 'Maintenance Preference' })

export type LandlordMaintenancePreferenceModel = Schema.Schema.Type<
  typeof LandlordMaintenancePreferenceModelSchema
>

export const LandlordPhotoModelSchema = Schema.Struct({
  ETag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier defining the object and change revision.',
    }),
  ),
  FileName: Schema.optionalKey(Schema.String.annotate({ description: 'The file name.' })),
  OID: Schema.optionalKey(Schema.String.annotate({ description: 'The unique Object ID (OID).' })),
  PhotoType: Schema.optionalKey(
    Schema.Literals(['Photo', 'Map', 'FloorPlan', 'SiteMap', 'AerialPhoto']).annotate({
      description: 'The photo type.',
    }),
  ),
}).annotate({ description: 'Stores a photo related to a property structure.' })

export type LandlordPhotoModel = Schema.Schema.Type<typeof LandlordPhotoModelSchema>

export const LandlordPhotoModelResultsSchema = Schema.Struct({
  Count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of results available for all pages',
    }),
  ),
  Data: Schema.optionalKey(
    Schema.Array(LandlordPhotoModelSchema).annotate({
      description: 'The resulting data returned from the paged query range',
    }),
  ),
}).annotate({ description: 'Holds results from a paged query returning LandlordPhotoModel values' })

export type LandlordPhotoModelResults = Schema.Schema.Type<typeof LandlordPhotoModelResultsSchema>

export const LandlordProfitLossRowModelSchema = Schema.Struct({
  MonthTotals: Schema.optionalKey(
    Schema.Array(KeyValuePairStringStringSchema).annotate({ description: 'Month Totals' }),
  ),
  NominalCode: Schema.optionalKey(Schema.String.annotate({ description: 'Nominal Code' })),
  Title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the values.' })),
  Total: Schema.optionalKey(Schema.String.annotate({ description: 'Total for all months.' })),
}).annotate({ description: 'Class for a group of entries.' })

export type LandlordProfitLossRowModel = Schema.Schema.Type<typeof LandlordProfitLossRowModelSchema>

export const LandlordProfitLossSectionModelSchema = Schema.Struct({
  Rows: Schema.optionalKey(
    Schema.Array(LandlordProfitLossRowModelSchema).annotate({ description: 'Rows.' }),
  ),
}).annotate({ description: 'Class for a group of entries.' })

export type LandlordProfitLossSectionModel = Schema.Schema.Type<
  typeof LandlordProfitLossSectionModelSchema
>

export const LandlordProfitLossModelSchema = Schema.Struct({
  DirectCosts: Schema.optionalKey(LandlordProfitLossSectionModelSchema),
  GrossProfitLoss: Schema.optionalKey(LandlordProfitLossSectionModelSchema),
  Income: Schema.optionalKey(LandlordProfitLossSectionModelSchema),
}).annotate({ description: 'Class to represent proffit loss report.' })

export type LandlordProfitLossModel = Schema.Schema.Type<typeof LandlordProfitLossModelSchema>

export const LandlordRentOustandingItemSchema = Schema.Struct({
  DebtDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Days since the tenant went into arrears',
    }),
  ),
  OutstandingRent: Schema.optionalKey(Schema.Number.annotate({ description: 'Outstanding Rent' })),
  Property: Schema.optionalKey(Schema.String.annotate({ description: 'Property' })),
  Tenant: Schema.optionalKey(Schema.String.annotate({ description: 'Tenant' })),
  TenantID: Schema.optionalKey(Schema.String.annotate({ description: 'TenantID' })),
}).annotate({ description: 'Outstanding Rent' })

export type LandlordRentOustandingItem = Schema.Schema.Type<typeof LandlordRentOustandingItemSchema>

export const LandlordRentArrearsModelSchema = Schema.Struct({
  ChaseNotes: Schema.optionalKey(
    Schema.Array(LandlordChaseNoteModelSchema).annotate({ description: 'Chase Notes' }),
  ),
  RentCollected: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Collected' })),
  RentOutstanding: Schema.optionalKey(
    Schema.Array(LandlordRentOustandingItemSchema).annotate({ description: 'Outstanding Rent' }),
  ),
  TotalRentArrears: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Arrears' })),
}).annotate({ description: 'Landlord Rent Arrears.' })

export type LandlordRentArrearsModel = Schema.Schema.Type<typeof LandlordRentArrearsModelSchema>

export const LandlordSettingsModelSchema = Schema.Struct({
  LinkedAccounts: Schema.optionalKey(
    Schema.Array(LandlordDetailsModelSchema).annotate({ description: 'Linked Accounts' }),
  ),
}).annotate({ description: 'Landlord Settings' })

export type LandlordSettingsModel = Schema.Schema.Type<typeof LandlordSettingsModelSchema>

export const LandlordSummaryTenancyModelSchema = Schema.Struct({
  Bond: Schema.optionalKey(Schema.Number.annotate({ description: 'Bomd' })),
  BranchID: Schema.optionalKey(Schema.String.annotate({ description: 'The Tenancy Branch ID' })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Description.' })),
  GlobalReference: Schema.optionalKey(Schema.String.annotate({ description: 'User Friendly ID' })),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'ID' })),
  MaintenanceJobs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maintenance Jobs.' }),
  ),
  ManagedRent: Schema.optionalKey(Schema.Boolean.annotate({ description: 'State of the tenancy' })),
  PropertyAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Property Address' }),
  ),
  Rent: Schema.optionalKey(Schema.String.annotate({ description: 'Rent' })),
  RentArrears: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Arrears' })),
  RentCollected: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Arrears' })),
  TenancyProperty: Schema.optionalKey(Schema.String.annotate({ description: 'Tenancy Property' })),
  TenancyState: Schema.optionalKey(Schema.String.annotate({ description: 'State of the tenancy' })),
}).annotate({ description: 'Landlord Summary - Landing Page.' })

export type LandlordSummaryTenancyModel = Schema.Schema.Type<
  typeof LandlordSummaryTenancyModelSchema
>

export const LandlordSummaryModelSchema = Schema.Struct({
  AccountBalance: Schema.optionalKey(Schema.Number.annotate({ description: 'Account Balance' })),
  LastPayment: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last Payment Made' }),
  ),
  Tenancies: Schema.optionalKey(
    Schema.Array(LandlordSummaryTenancyModelSchema).annotate({ description: 'Tenancies' }),
  ),
  TotalRentArrears: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Arrears' })),
}).annotate({ description: 'Landlord Summary - Landing Page.' })

export type LandlordSummaryModel = Schema.Schema.Type<typeof LandlordSummaryModelSchema>

export const LandlordTenancyModelSchema = Schema.Struct({
  ActualEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Actual End Date' }),
  ),
  Beds: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ description: 'Beds' })),
  Bond: Schema.optionalKey(Schema.Number.annotate({ description: 'Bond' })),
  BranchID: Schema.optionalKey(Schema.String.annotate({ description: 'The tenancy branch ID:-' })),
  Certificates: Schema.optionalKey(
    Schema.Array(LandlordMaintenanceCertificateModelSchema).annotate({
      description: 'Maintenance Certificates.',
    }),
  ),
  Documents: Schema.optionalKey(
    Schema.Array(LettingsLandlordDocumentSchema).annotate({ description: 'Tenancy documents:-' }),
  ),
  FixedDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Fixed Date' }),
  ),
  GlobalReference: Schema.optionalKey(Schema.String.annotate({ description: 'User Friendly ID' })),
  ID: Schema.optionalKey(Schema.String.annotate({ description: 'ID' })),
  Inspections: Schema.optionalKey(
    Schema.Array(LandlordLettingsInspectionModelSchema).annotate({ description: 'Inspections' }),
  ),
  ManagedRent: Schema.optionalKey(Schema.Boolean.annotate({ description: 'State of the tenancy' })),
  Preferences: Schema.optionalKey(
    Schema.Array(LandlordMaintenancePreferenceModelSchema).annotate({
      description: 'Maintenance Preferences.',
    }),
  ),
  PreviousRentAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Previous Rent Amount' }),
  ),
  PropertyAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display Property Address' }),
  ),
  Rent: Schema.optionalKey(Schema.String.annotate({ description: 'Rent' })),
  RentAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Rent Amount' })),
  StartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Start Date' }),
  ),
  TenancyProperty: Schema.optionalKey(Schema.String.annotate({ description: 'Tenancy Property' })),
  TenancyState: Schema.optionalKey(Schema.String.annotate({ description: 'State of the tenancy' })),
  Tenants: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Tenants' })),
}).annotate({ description: 'Landlord Tenancy Model.' })

export type LandlordTenancyModel = Schema.Schema.Type<typeof LandlordTenancyModelSchema>

export const ObjectSchema = Schema.Struct({})

export type Object = Schema.Schema.Type<typeof ObjectSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BranchModelResultsSchema),
})

export const getV2CustomerShortNameBranchBranchesBranchIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ shortName: Schema.String, branchID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BranchModelSchema),
})

export const getV2CustomerShortNameLandlordAccountingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordAccountingModelSchema),
})

export const getV2CustomerShortNameLandlordDocumentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, ID: Schema.String })),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNameLandlordInventoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, tenancyID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNameLandlordInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, invoiceID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNameLandlordLandlordcrmentriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LandlordCrmEntrySchema)),
})

export const getV2CustomerShortNameLandlordMaintenanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordMaintenanceModelSchema),
})

export const getV2CustomerShortNameLandlordProfitlossHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordProfitLossModelSchema),
})

export const getV2CustomerShortNameLandlordRentarrearsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordRentArrearsModelSchema),
})

export const getV2CustomerShortNameLandlordSasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      yearEnd: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNameLandlordSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordSettingsModelSchema),
})

export const getV2CustomerShortNameLandlordSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(LandlordSummaryModelSchema),
})

export const getV2CustomerShortNameLandlordTenancyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, tenancyID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LandlordTenancyModelSchema),
})

export const postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      tenancyID: Schema.String,
      name: Schema.String,
      notes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getV2CustomerShortNameLandlordTenancyagreementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, tenancyID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNamePhotoDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      photoID: Schema.String,
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const getV2CustomerShortNamePropertyPropertyIDPhotosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ shortName: Schema.String, propertyID: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(LandlordPhotoModelResultsSchema),
})

export const getV2CustomerShortNameSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postV2CustomerShortNameSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, password: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const deleteV2CustomerShortNameSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const postV2CustomerShortNameSessionCreatelandlordloginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String,
      title: Schema.String,
      forename: Schema.String,
      surname: Schema.String,
      propertyAddress: Schema.String,
      contactDetails: Schema.String,
      branchID: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putV2CustomerShortNameSessionPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, oldPassword: Schema.String, newPassword: Schema.String }),
  ),
})

export const postV2CustomerShortNameSessionResetpasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
})
