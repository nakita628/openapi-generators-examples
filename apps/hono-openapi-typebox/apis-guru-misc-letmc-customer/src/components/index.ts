import { Type, type Static } from 'typebox'

export const BranchModelSchema = Type.Object(
  {
    Address1: Type.Optional(Type.String({ description: 'Branch address line 1.' })),
    Address2: Type.Optional(Type.String({ description: 'Branch address line 2.' })),
    Address3: Type.Optional(Type.String({ description: 'Branch address line 3.' })),
    Address4: Type.Optional(Type.String({ description: 'Branch address line 4.' })),
    CompanyName: Type.Optional(
      Type.String({
        description:
          'The relevant company name, if not the one specified on the branch then the one on company.',
      }),
    ),
    County: Type.Optional(Type.String({ description: 'County' })),
    EMailAddress: Type.Optional(Type.String({ description: 'Branch email address.' })),
    ETag: Type.Optional(
      Type.String({ description: 'A unique identifier defining the object and change revision.' }),
    ),
    FaxPhone: Type.Optional(Type.String({ description: 'Branch fax phone number.' })),
    LandPhone: Type.Optional(Type.String({ description: 'Branch land phone number.' })),
    Name: Type.Optional(Type.String({ description: 'The branch name.' })),
    OID: Type.Optional(Type.String({ description: 'The unique Object ID (OID).' })),
    Postcode: Type.Optional(Type.String({ description: 'Branch address postcode.' })),
    WebAddress: Type.Optional(Type.String({ description: 'Branch web address.' })),
  },
  { ref: 'BranchModel', description: 'Defines a single branch of a client.' },
)

export type BranchModel = Static<typeof BranchModelSchema>

export const BranchModelResultsSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Integer({ description: 'The total number of results available for all pages' }),
    ),
    Data: Type.Optional(
      Type.Array(BranchModelSchema, {
        description: 'The resulting data returned from the paged query range',
      }),
    ),
  },
  {
    ref: 'BranchModelResults',
    description: 'Holds results from a paged query returning BranchModel values',
  },
)

export type BranchModelResults = Static<typeof BranchModelResultsSchema>

export const KeyValuePairStringStringSchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'KeyValuePair_String_String_' },
)

export type KeyValuePairStringString = Static<typeof KeyValuePairStringStringSchema>

export const LandlordAccountingEntryModelSchema = Type.Object(
  {
    Amount: Type.Optional(Type.Number({ description: 'Amount' })),
    Date: Type.Optional(Type.String({ format: 'date-time', description: 'Payment Date' })),
    Description: Type.Optional(Type.String({ description: 'Description.' })),
    TransactionNumber: Type.Optional(Type.Integer({ description: 'Transaction Number' })),
  },
  { ref: 'LandlordAccountingEntryModel', description: 'Landlord Accounting - Finance Entry' },
)

export type LandlordAccountingEntryModel = Static<typeof LandlordAccountingEntryModelSchema>

export const LandlordAccountingInvoiceModelSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ format: 'date-time', description: 'Payment Date' })),
    InvoiceID: Type.Optional(Type.String({ description: 'Transaction Number' })),
    IsMaintenanceInvoice: Type.Optional(
      Type.Boolean({ description: 'Does this invoice contain contractor payments?' }),
    ),
  },
  { ref: 'LandlordAccountingInvoiceModel', description: 'Invoices' },
)

export type LandlordAccountingInvoiceModel = Static<typeof LandlordAccountingInvoiceModelSchema>

export const LandlordAccountingModelSchema = Type.Object(
  {
    AccountBalance: Type.Optional(Type.Number({ description: 'Account Balance' })),
    LastPayment: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last Payment Made' }),
    ),
    PaymentHistory: Type.Optional(
      Type.Array(LandlordAccountingEntryModelSchema, { description: 'Payment History' }),
    ),
    Statements: Type.Optional(
      Type.Array(LandlordAccountingInvoiceModelSchema, { description: 'Statements' }),
    ),
  },
  { ref: 'LandlordAccountingModel', description: 'Landlord Accounting' },
)

export type LandlordAccountingModel = Static<typeof LandlordAccountingModelSchema>

export const LandlordChaseNoteModelSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ format: 'date-time', description: 'Created Date' })),
    Note: Type.Optional(Type.String({ description: 'Note.' })),
    NoteType: Type.Optional(Type.String({ description: 'Note Type' })),
    TenantID: Type.Optional(Type.String({ description: 'Tenant' })),
  },
  { ref: 'LandlordChaseNoteModel', description: 'Landlord Arrears Chase Note.' },
)

export type LandlordChaseNoteModel = Static<typeof LandlordChaseNoteModelSchema>

export const LandlordCrmEntrySchema = Type.Object(
  {
    BranchID: Type.Optional(Type.String()),
    GlobalReference: Type.Optional(Type.String()),
    Name: Type.Optional(Type.String()),
    OID: Type.Optional(Type.String()),
  },
  { ref: 'LandlordCrmEntry', description: 'Class for Landlord CRM Entries' },
)

export type LandlordCrmEntry = Static<typeof LandlordCrmEntrySchema>

export const LandlordDetailsModelSchema = Type.Object(
  {
    Address: Type.Optional(Type.String({ description: 'Address' })),
    Email: Type.Optional(Type.String({ description: 'Email' })),
    GlobalReference: Type.Optional(Type.String({ description: 'User Friendly ID' })),
    ID: Type.Optional(Type.String({ description: 'ID' })),
    Mobile: Type.Optional(Type.String({ description: 'Mobile' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    Phone: Type.Optional(Type.String({ description: 'Phone' })),
  },
  { ref: 'LandlordDetailsModel', description: 'Landlord Details' },
)

export type LandlordDetailsModel = Static<typeof LandlordDetailsModelSchema>

export const LandlordLettingsInspectionModelSchema = Type.Object(
  {
    InspectionDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'InspectionDate' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Notes' })),
  },
  { ref: 'LandlordLettingsInspectionModel', description: 'Lettings Inspection' },
)

export type LandlordLettingsInspectionModel = Static<typeof LandlordLettingsInspectionModelSchema>

export const LettingsLandlordDocumentSchema = Type.Object(
  {
    FileName: Type.Optional(Type.String({ description: 'File Name' })),
    FileSize: Type.Optional(Type.Integer({ description: 'File Size Bytes' })),
    ID: Type.Optional(Type.String({ description: 'ID' })),
    MIMEType: Type.Optional(Type.String({ description: 'MIME Type' })),
    Note: Type.Optional(Type.String({ description: 'Document Note' })),
  },
  { ref: 'LettingsLandlordDocument', description: 'Document details.' },
)

export type LettingsLandlordDocument = Static<typeof LettingsLandlordDocumentSchema>

export const LandlordMaintenanceCertificateModelSchema = Type.Object(
  {
    Due: Type.Optional(Type.String({ format: 'date-time', description: 'Due' })),
    Files: Type.Optional(Type.Array(LettingsLandlordDocumentSchema, { description: 'Files' })),
    Status: Type.Optional(Type.String({ description: 'Status.' })),
    Type: Type.Optional(Type.String({ description: 'Type' })),
  },
  { ref: 'LandlordMaintenanceCertificateModel', description: 'Maintenance Certificate' },
)

export type LandlordMaintenanceCertificateModel = Static<
  typeof LandlordMaintenanceCertificateModelSchema
>

export const LandlordMaintenanceJobNoteModelSchema = Type.Object(
  {
    CreatedAt: Type.Optional(Type.String({ format: 'date-time', description: 'Created At:-' })),
    NoteContents: Type.Optional(Type.String({ description: 'Note Contents:-' })),
    OID: Type.Optional(Type.String({ description: 'Job ID:-' })),
  },
  { ref: 'LandlordMaintenanceJobNoteModel', description: 'Maintenance Job Note Helper Model:-' },
)

export type LandlordMaintenanceJobNoteModel = Static<typeof LandlordMaintenanceJobNoteModelSchema>

export const LandlordMaintenanceJobModelSchema = Type.Object(
  {
    AssignedTo: Type.Optional(Type.String({ description: 'AssignedTo' })),
    ClosedDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Job Closed Date:-', readOnly: true }),
    ),
    Description: Type.Optional(Type.String({ description: 'Description' })),
    MaintenanceNotes: Type.Optional(Type.Array(LandlordMaintenanceJobNoteModelSchema)),
    Property: Type.Optional(Type.String({ description: 'Property' })),
    Reported: Type.Optional(Type.String({ format: 'date-time', description: 'Reported' })),
    Status: Type.Optional(Type.String({ description: 'Status' })),
  },
  { ref: 'LandlordMaintenanceJobModel', description: 'Maintenance Job' },
)

export type LandlordMaintenanceJobModel = Static<typeof LandlordMaintenanceJobModelSchema>

export const LandlordMaintenanceModelSchema = Type.Object(
  {
    Jobs: Type.Optional(
      Type.Array(LandlordMaintenanceJobModelSchema, { description: 'Maintenance Jobs.' }),
    ),
  },
  { ref: 'LandlordMaintenanceModel', description: 'Landlord Maintenance' },
)

export type LandlordMaintenanceModel = Static<typeof LandlordMaintenanceModelSchema>

export const LandlordMaintenancePreferenceModelSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name' })),
    Notes: Type.Optional(Type.String({ description: 'Notes.' })),
    Type: Type.Optional(Type.String({ description: 'Type' })),
  },
  { ref: 'LandlordMaintenancePreferenceModel', description: 'Maintenance Preference' },
)

export type LandlordMaintenancePreferenceModel = Static<
  typeof LandlordMaintenancePreferenceModelSchema
>

export const LandlordPhotoModelSchema = Type.Object(
  {
    ETag: Type.Optional(
      Type.String({ description: 'A unique identifier defining the object and change revision.' }),
    ),
    FileName: Type.Optional(Type.String({ description: 'The file name.' })),
    OID: Type.Optional(Type.String({ description: 'The unique Object ID (OID).' })),
    PhotoType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Photo'),
          Type.Literal('Map'),
          Type.Literal('FloorPlan'),
          Type.Literal('SiteMap'),
          Type.Literal('AerialPhoto'),
        ],
        { description: 'The photo type.' },
      ),
    ),
  },
  { ref: 'LandlordPhotoModel', description: 'Stores a photo related to a property structure.' },
)

export type LandlordPhotoModel = Static<typeof LandlordPhotoModelSchema>

export const LandlordPhotoModelResultsSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Integer({ description: 'The total number of results available for all pages' }),
    ),
    Data: Type.Optional(
      Type.Array(LandlordPhotoModelSchema, {
        description: 'The resulting data returned from the paged query range',
      }),
    ),
  },
  {
    ref: 'LandlordPhotoModelResults',
    description: 'Holds results from a paged query returning LandlordPhotoModel values',
  },
)

export type LandlordPhotoModelResults = Static<typeof LandlordPhotoModelResultsSchema>

export const LandlordProfitLossRowModelSchema = Type.Object(
  {
    MonthTotals: Type.Optional(
      Type.Array(KeyValuePairStringStringSchema, { description: 'Month Totals' }),
    ),
    NominalCode: Type.Optional(Type.String({ description: 'Nominal Code' })),
    Title: Type.Optional(Type.String({ description: 'Title of the values.' })),
    Total: Type.Optional(Type.String({ description: 'Total for all months.' })),
  },
  { ref: 'LandlordProfitLossRowModel', description: 'Class for a group of entries.' },
)

export type LandlordProfitLossRowModel = Static<typeof LandlordProfitLossRowModelSchema>

export const LandlordProfitLossSectionModelSchema = Type.Object(
  { Rows: Type.Optional(Type.Array(LandlordProfitLossRowModelSchema, { description: 'Rows.' })) },
  { ref: 'LandlordProfitLossSectionModel', description: 'Class for a group of entries.' },
)

export type LandlordProfitLossSectionModel = Static<typeof LandlordProfitLossSectionModelSchema>

export const LandlordProfitLossModelSchema = Type.Object(
  {
    DirectCosts: Type.Optional(LandlordProfitLossSectionModelSchema),
    GrossProfitLoss: Type.Optional(LandlordProfitLossSectionModelSchema),
    Income: Type.Optional(LandlordProfitLossSectionModelSchema),
  },
  { ref: 'LandlordProfitLossModel', description: 'Class to represent proffit loss report.' },
)

export type LandlordProfitLossModel = Static<typeof LandlordProfitLossModelSchema>

export const LandlordRentOustandingItemSchema = Type.Object(
  {
    DebtDays: Type.Optional(
      Type.Integer({ description: 'Days since the tenant went into arrears' }),
    ),
    OutstandingRent: Type.Optional(Type.Number({ description: 'Outstanding Rent' })),
    Property: Type.Optional(Type.String({ description: 'Property' })),
    Tenant: Type.Optional(Type.String({ description: 'Tenant' })),
    TenantID: Type.Optional(Type.String({ description: 'TenantID' })),
  },
  { ref: 'LandlordRentOustandingItem', description: 'Outstanding Rent' },
)

export type LandlordRentOustandingItem = Static<typeof LandlordRentOustandingItemSchema>

export const LandlordRentArrearsModelSchema = Type.Object(
  {
    ChaseNotes: Type.Optional(
      Type.Array(LandlordChaseNoteModelSchema, { description: 'Chase Notes' }),
    ),
    RentCollected: Type.Optional(Type.Number({ description: 'Rent Collected' })),
    RentOutstanding: Type.Optional(
      Type.Array(LandlordRentOustandingItemSchema, { description: 'Outstanding Rent' }),
    ),
    TotalRentArrears: Type.Optional(Type.Number({ description: 'Rent Arrears' })),
  },
  { ref: 'LandlordRentArrearsModel', description: 'Landlord Rent Arrears.' },
)

export type LandlordRentArrearsModel = Static<typeof LandlordRentArrearsModelSchema>

export const LandlordSettingsModelSchema = Type.Object(
  {
    LinkedAccounts: Type.Optional(
      Type.Array(LandlordDetailsModelSchema, { description: 'Linked Accounts' }),
    ),
  },
  { ref: 'LandlordSettingsModel', description: 'Landlord Settings' },
)

export type LandlordSettingsModel = Static<typeof LandlordSettingsModelSchema>

export const LandlordSummaryTenancyModelSchema = Type.Object(
  {
    Bond: Type.Optional(Type.Number({ description: 'Bomd' })),
    BranchID: Type.Optional(Type.String({ description: 'The Tenancy Branch ID' })),
    Description: Type.Optional(Type.String({ description: 'Description.' })),
    GlobalReference: Type.Optional(Type.String({ description: 'User Friendly ID' })),
    ID: Type.Optional(Type.String({ description: 'ID' })),
    MaintenanceJobs: Type.Optional(Type.Integer({ description: 'Maintenance Jobs.' })),
    ManagedRent: Type.Optional(Type.Boolean({ description: 'State of the tenancy' })),
    PropertyAddress: Type.Optional(Type.String({ description: 'Display Property Address' })),
    Rent: Type.Optional(Type.String({ description: 'Rent' })),
    RentArrears: Type.Optional(Type.Number({ description: 'Rent Arrears' })),
    RentCollected: Type.Optional(Type.Number({ description: 'Rent Arrears' })),
    TenancyProperty: Type.Optional(Type.String({ description: 'Tenancy Property' })),
    TenancyState: Type.Optional(Type.String({ description: 'State of the tenancy' })),
  },
  { ref: 'LandlordSummaryTenancyModel', description: 'Landlord Summary - Landing Page.' },
)

export type LandlordSummaryTenancyModel = Static<typeof LandlordSummaryTenancyModelSchema>

export const LandlordSummaryModelSchema = Type.Object(
  {
    AccountBalance: Type.Optional(Type.Number({ description: 'Account Balance' })),
    LastPayment: Type.Optional(
      Type.String({ format: 'date-time', description: 'Last Payment Made' }),
    ),
    Tenancies: Type.Optional(
      Type.Array(LandlordSummaryTenancyModelSchema, { description: 'Tenancies' }),
    ),
    TotalRentArrears: Type.Optional(Type.Number({ description: 'Rent Arrears' })),
  },
  { ref: 'LandlordSummaryModel', description: 'Landlord Summary - Landing Page.' },
)

export type LandlordSummaryModel = Static<typeof LandlordSummaryModelSchema>

export const LandlordTenancyModelSchema = Type.Object(
  {
    ActualEndDate: Type.Optional(
      Type.String({ format: 'date-time', description: 'Actual End Date' }),
    ),
    Beds: Type.Optional(Type.Integer({ description: 'Beds' })),
    Bond: Type.Optional(Type.Number({ description: 'Bond' })),
    BranchID: Type.Optional(Type.String({ description: 'The tenancy branch ID:-' })),
    Certificates: Type.Optional(
      Type.Array(LandlordMaintenanceCertificateModelSchema, {
        description: 'Maintenance Certificates.',
      }),
    ),
    Documents: Type.Optional(
      Type.Array(LettingsLandlordDocumentSchema, { description: 'Tenancy documents:-' }),
    ),
    FixedDate: Type.Optional(Type.String({ format: 'date-time', description: 'Fixed Date' })),
    GlobalReference: Type.Optional(Type.String({ description: 'User Friendly ID' })),
    ID: Type.Optional(Type.String({ description: 'ID' })),
    Inspections: Type.Optional(
      Type.Array(LandlordLettingsInspectionModelSchema, { description: 'Inspections' }),
    ),
    ManagedRent: Type.Optional(Type.Boolean({ description: 'State of the tenancy' })),
    Preferences: Type.Optional(
      Type.Array(LandlordMaintenancePreferenceModelSchema, {
        description: 'Maintenance Preferences.',
      }),
    ),
    PreviousRentAmount: Type.Optional(Type.Number({ description: 'Previous Rent Amount' })),
    PropertyAddress: Type.Optional(Type.String({ description: 'Display Property Address' })),
    Rent: Type.Optional(Type.String({ description: 'Rent' })),
    RentAmount: Type.Optional(Type.Number({ description: 'Rent Amount' })),
    StartDate: Type.Optional(Type.String({ format: 'date-time', description: 'Start Date' })),
    TenancyProperty: Type.Optional(Type.String({ description: 'Tenancy Property' })),
    TenancyState: Type.Optional(Type.String({ description: 'State of the tenancy' })),
    Tenants: Type.Optional(Type.Array(Type.String(), { description: 'Tenants' })),
  },
  { ref: 'LandlordTenancyModel', description: 'Landlord Tenancy Model.' },
)

export type LandlordTenancyModel = Static<typeof LandlordTenancyModelSchema>

export const ObjectSchema = Type.Object({}, { ref: 'Object' })

export type Object = Static<typeof ObjectSchema>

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
