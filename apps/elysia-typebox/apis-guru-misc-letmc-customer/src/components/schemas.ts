import { t } from 'elysia'

export const BranchModelSchema = t.Object(
  {
    Address1: t.Optional(t.String({ description: 'Branch address line 1.' })),
    Address2: t.Optional(t.String({ description: 'Branch address line 2.' })),
    Address3: t.Optional(t.String({ description: 'Branch address line 3.' })),
    Address4: t.Optional(t.String({ description: 'Branch address line 4.' })),
    CompanyName: t.Optional(
      t.String({
        description:
          'The relevant company name, if not the one specified on the branch then the one on company.',
      }),
    ),
    County: t.Optional(t.String({ description: 'County' })),
    EMailAddress: t.Optional(t.String({ description: 'Branch email address.' })),
    ETag: t.Optional(
      t.String({ description: 'A unique identifier defining the object and change revision.' }),
    ),
    FaxPhone: t.Optional(t.String({ description: 'Branch fax phone number.' })),
    LandPhone: t.Optional(t.String({ description: 'Branch land phone number.' })),
    Name: t.Optional(t.String({ description: 'The branch name.' })),
    OID: t.Optional(t.String({ description: 'The unique Object ID (OID).' })),
    Postcode: t.Optional(t.String({ description: 'Branch address postcode.' })),
    WebAddress: t.Optional(t.String({ description: 'Branch web address.' })),
  },
  { description: 'Defines a single branch of a client.' },
)

export const BranchModelResultsSchema = t.Object(
  {
    Count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of results available for all pages',
      }),
    ),
    Data: t.Optional(
      t.Array(BranchModelSchema, {
        description: 'The resulting data returned from the paged query range',
      }),
    ),
  },
  { description: 'Holds results from a paged query returning BranchModel values' },
)

export const KeyValuePairStringStringSchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const LandlordAccountingEntryModelSchema = t.Object(
  {
    Amount: t.Optional(t.Number({ format: 'double', description: 'Amount' })),
    Date: t.Optional(t.Date({ description: 'Payment Date' })),
    Description: t.Optional(t.String({ description: 'Description.' })),
    TransactionNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Transaction Number',
      }),
    ),
  },
  { description: 'Landlord Accounting - Finance Entry' },
)

export const LandlordAccountingInvoiceModelSchema = t.Object(
  {
    Date: t.Optional(t.Date({ description: 'Payment Date' })),
    InvoiceID: t.Optional(t.String({ description: 'Transaction Number' })),
    IsMaintenanceInvoice: t.Optional(
      t.Boolean({ description: 'Does this invoice contain contractor payments?' }),
    ),
  },
  { description: 'Invoices' },
)

export const LandlordAccountingModelSchema = t.Object(
  {
    AccountBalance: t.Optional(t.Number({ format: 'double', description: 'Account Balance' })),
    LastPayment: t.Optional(t.Date({ description: 'Last Payment Made' })),
    PaymentHistory: t.Optional(
      t.Array(LandlordAccountingEntryModelSchema, { description: 'Payment History' }),
    ),
    Statements: t.Optional(
      t.Array(LandlordAccountingInvoiceModelSchema, { description: 'Statements' }),
    ),
  },
  { description: 'Landlord Accounting' },
)

export const LandlordChaseNoteModelSchema = t.Object(
  {
    Date: t.Optional(t.Date({ description: 'Created Date' })),
    Note: t.Optional(t.String({ description: 'Note.' })),
    NoteType: t.Optional(t.String({ description: 'Note Type' })),
    TenantID: t.Optional(t.String({ description: 'Tenant' })),
  },
  { description: 'Landlord Arrears Chase Note.' },
)

export const LandlordCrmEntrySchema = t.Object(
  {
    BranchID: t.Optional(t.String()),
    GlobalReference: t.Optional(t.String()),
    Name: t.Optional(t.String()),
    OID: t.Optional(t.String()),
  },
  { description: 'Class for Landlord CRM Entries' },
)

export const LandlordDetailsModelSchema = t.Object(
  {
    Address: t.Optional(t.String({ description: 'Address' })),
    Email: t.Optional(t.String({ description: 'Email' })),
    GlobalReference: t.Optional(t.String({ description: 'User Friendly ID' })),
    ID: t.Optional(t.String({ description: 'ID' })),
    Mobile: t.Optional(t.String({ description: 'Mobile' })),
    Name: t.Optional(t.String({ description: 'Name' })),
    Phone: t.Optional(t.String({ description: 'Phone' })),
  },
  { description: 'Landlord Details' },
)

export const LandlordLettingsInspectionModelSchema = t.Object(
  {
    InspectionDate: t.Optional(t.Date({ description: 'InspectionDate' })),
    Notes: t.Optional(t.String({ description: 'Notes' })),
  },
  { description: 'Lettings Inspection' },
)

export const LettingsLandlordDocumentSchema = t.Object(
  {
    FileName: t.Optional(t.String({ description: 'File Name' })),
    FileSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'File Size Bytes',
      }),
    ),
    ID: t.Optional(t.String({ description: 'ID' })),
    MIMEType: t.Optional(t.String({ description: 'MIME Type' })),
    Note: t.Optional(t.String({ description: 'Document Note' })),
  },
  { description: 'Document details.' },
)

export const LandlordMaintenanceCertificateModelSchema = t.Object(
  {
    Due: t.Optional(t.Date({ description: 'Due' })),
    Files: t.Optional(t.Array(LettingsLandlordDocumentSchema, { description: 'Files' })),
    Status: t.Optional(t.String({ description: 'Status.' })),
    Type: t.Optional(t.String({ description: 'Type' })),
  },
  { description: 'Maintenance Certificate' },
)

export const LandlordMaintenanceJobNoteModelSchema = t.Object(
  {
    CreatedAt: t.Optional(t.Date({ description: 'Created At:-' })),
    NoteContents: t.Optional(t.String({ description: 'Note Contents:-' })),
    OID: t.Optional(t.String({ description: 'Job ID:-' })),
  },
  { description: 'Maintenance Job Note Helper Model:-' },
)

export const LandlordMaintenanceJobModelSchema = t.Object(
  {
    AssignedTo: t.Optional(t.String({ description: 'AssignedTo' })),
    ClosedDate: t.ReadonlyOptional(t.Date({ description: 'Job Closed Date:-', readOnly: true })),
    Description: t.Optional(t.String({ description: 'Description' })),
    MaintenanceNotes: t.Optional(t.Array(LandlordMaintenanceJobNoteModelSchema)),
    Property: t.Optional(t.String({ description: 'Property' })),
    Reported: t.Optional(t.Date({ description: 'Reported' })),
    Status: t.Optional(t.String({ description: 'Status' })),
  },
  { description: 'Maintenance Job' },
)

export const LandlordMaintenanceModelSchema = t.Object(
  {
    Jobs: t.Optional(
      t.Array(LandlordMaintenanceJobModelSchema, { description: 'Maintenance Jobs.' }),
    ),
  },
  { description: 'Landlord Maintenance' },
)

export const LandlordMaintenancePreferenceModelSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Name' })),
    Notes: t.Optional(t.String({ description: 'Notes.' })),
    Type: t.Optional(t.String({ description: 'Type' })),
  },
  { description: 'Maintenance Preference' },
)

export const LandlordPhotoModelSchema = t.Object(
  {
    ETag: t.Optional(
      t.String({ description: 'A unique identifier defining the object and change revision.' }),
    ),
    FileName: t.Optional(t.String({ description: 'The file name.' })),
    OID: t.Optional(t.String({ description: 'The unique Object ID (OID).' })),
    PhotoType: t.Optional(
      t.UnionEnum(['Photo', 'Map', 'FloorPlan', 'SiteMap', 'AerialPhoto'], {
        description: 'The photo type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Stores a photo related to a property structure.' },
)

export const LandlordPhotoModelResultsSchema = t.Object(
  {
    Count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of results available for all pages',
      }),
    ),
    Data: t.Optional(
      t.Array(LandlordPhotoModelSchema, {
        description: 'The resulting data returned from the paged query range',
      }),
    ),
  },
  { description: 'Holds results from a paged query returning LandlordPhotoModel values' },
)

export const LandlordProfitLossRowModelSchema = t.Object(
  {
    MonthTotals: t.Optional(
      t.Array(KeyValuePairStringStringSchema, { description: 'Month Totals' }),
    ),
    NominalCode: t.Optional(t.String({ description: 'Nominal Code' })),
    Title: t.Optional(t.String({ description: 'Title of the values.' })),
    Total: t.Optional(t.String({ description: 'Total for all months.' })),
  },
  { description: 'Class for a group of entries.' },
)

export const LandlordProfitLossSectionModelSchema = t.Object(
  { Rows: t.Optional(t.Array(LandlordProfitLossRowModelSchema, { description: 'Rows.' })) },
  { description: 'Class for a group of entries.' },
)

export const LandlordProfitLossModelSchema = t.Object(
  {
    DirectCosts: t.Optional(LandlordProfitLossSectionModelSchema),
    GrossProfitLoss: t.Optional(LandlordProfitLossSectionModelSchema),
    Income: t.Optional(LandlordProfitLossSectionModelSchema),
  },
  { description: 'Class to represent proffit loss report.' },
)

export const LandlordRentOustandingItemSchema = t.Object(
  {
    DebtDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Days since the tenant went into arrears',
      }),
    ),
    OutstandingRent: t.Optional(t.Number({ format: 'double', description: 'Outstanding Rent' })),
    Property: t.Optional(t.String({ description: 'Property' })),
    Tenant: t.Optional(t.String({ description: 'Tenant' })),
    TenantID: t.Optional(t.String({ description: 'TenantID' })),
  },
  { description: 'Outstanding Rent' },
)

export const LandlordRentArrearsModelSchema = t.Object(
  {
    ChaseNotes: t.Optional(t.Array(LandlordChaseNoteModelSchema, { description: 'Chase Notes' })),
    RentCollected: t.Optional(t.Number({ format: 'double', description: 'Rent Collected' })),
    RentOutstanding: t.Optional(
      t.Array(LandlordRentOustandingItemSchema, { description: 'Outstanding Rent' }),
    ),
    TotalRentArrears: t.Optional(t.Number({ format: 'double', description: 'Rent Arrears' })),
  },
  { description: 'Landlord Rent Arrears.' },
)

export const LandlordSettingsModelSchema = t.Object(
  {
    LinkedAccounts: t.Optional(
      t.Array(LandlordDetailsModelSchema, { description: 'Linked Accounts' }),
    ),
  },
  { description: 'Landlord Settings' },
)

export const LandlordSummaryTenancyModelSchema = t.Object(
  {
    Bond: t.Optional(t.Number({ format: 'double', description: 'Bomd' })),
    BranchID: t.Optional(t.String({ description: 'The Tenancy Branch ID' })),
    Description: t.Optional(t.String({ description: 'Description.' })),
    GlobalReference: t.Optional(t.String({ description: 'User Friendly ID' })),
    ID: t.Optional(t.String({ description: 'ID' })),
    MaintenanceJobs: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maintenance Jobs.',
      }),
    ),
    ManagedRent: t.Optional(t.Boolean({ description: 'State of the tenancy' })),
    PropertyAddress: t.Optional(t.String({ description: 'Display Property Address' })),
    Rent: t.Optional(t.String({ description: 'Rent' })),
    RentArrears: t.Optional(t.Number({ format: 'double', description: 'Rent Arrears' })),
    RentCollected: t.Optional(t.Number({ format: 'double', description: 'Rent Arrears' })),
    TenancyProperty: t.Optional(t.String({ description: 'Tenancy Property' })),
    TenancyState: t.Optional(t.String({ description: 'State of the tenancy' })),
  },
  { description: 'Landlord Summary - Landing Page.' },
)

export const LandlordSummaryModelSchema = t.Object(
  {
    AccountBalance: t.Optional(t.Number({ format: 'double', description: 'Account Balance' })),
    LastPayment: t.Optional(t.Date({ description: 'Last Payment Made' })),
    Tenancies: t.Optional(t.Array(LandlordSummaryTenancyModelSchema, { description: 'Tenancies' })),
    TotalRentArrears: t.Optional(t.Number({ format: 'double', description: 'Rent Arrears' })),
  },
  { description: 'Landlord Summary - Landing Page.' },
)

export const LandlordTenancyModelSchema = t.Object(
  {
    ActualEndDate: t.Optional(t.Date({ description: 'Actual End Date' })),
    Beds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Beds',
      }),
    ),
    Bond: t.Optional(t.Number({ format: 'double', description: 'Bond' })),
    BranchID: t.Optional(t.String({ description: 'The tenancy branch ID:-' })),
    Certificates: t.Optional(
      t.Array(LandlordMaintenanceCertificateModelSchema, {
        description: 'Maintenance Certificates.',
      }),
    ),
    Documents: t.Optional(
      t.Array(LettingsLandlordDocumentSchema, { description: 'Tenancy documents:-' }),
    ),
    FixedDate: t.Optional(t.Date({ description: 'Fixed Date' })),
    GlobalReference: t.Optional(t.String({ description: 'User Friendly ID' })),
    ID: t.Optional(t.String({ description: 'ID' })),
    Inspections: t.Optional(
      t.Array(LandlordLettingsInspectionModelSchema, { description: 'Inspections' }),
    ),
    ManagedRent: t.Optional(t.Boolean({ description: 'State of the tenancy' })),
    Preferences: t.Optional(
      t.Array(LandlordMaintenancePreferenceModelSchema, {
        description: 'Maintenance Preferences.',
      }),
    ),
    PreviousRentAmount: t.Optional(
      t.Number({ format: 'double', description: 'Previous Rent Amount' }),
    ),
    PropertyAddress: t.Optional(t.String({ description: 'Display Property Address' })),
    Rent: t.Optional(t.String({ description: 'Rent' })),
    RentAmount: t.Optional(t.Number({ format: 'double', description: 'Rent Amount' })),
    StartDate: t.Optional(t.Date({ description: 'Start Date' })),
    TenancyProperty: t.Optional(t.String({ description: 'Tenancy Property' })),
    TenancyState: t.Optional(t.String({ description: 'State of the tenancy' })),
    Tenants: t.Optional(t.Array(t.String(), { description: 'Tenants' })),
  },
  { description: 'Landlord Tenancy Model.' },
)

export const ObjectSchema = t.Object({})
