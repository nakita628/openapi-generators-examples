import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BranchModelSchema = v.pipe(
  v.partial(
    v.object({
      Address1: v.pipe(v.string(), v.description('Branch address line 1.')),
      Address2: v.pipe(v.string(), v.description('Branch address line 2.')),
      Address3: v.pipe(v.string(), v.description('Branch address line 3.')),
      Address4: v.pipe(v.string(), v.description('Branch address line 4.')),
      CompanyName: v.pipe(
        v.string(),
        v.description(
          'The relevant company name, if not the one specified on the branch then the one on company.',
        ),
      ),
      County: v.pipe(v.string(), v.description('County')),
      EMailAddress: v.pipe(v.string(), v.description('Branch email address.')),
      ETag: v.pipe(
        v.string(),
        v.description('A unique identifier defining the object and change revision.'),
      ),
      FaxPhone: v.pipe(v.string(), v.description('Branch fax phone number.')),
      LandPhone: v.pipe(v.string(), v.description('Branch land phone number.')),
      Name: v.pipe(v.string(), v.description('The branch name.')),
      OID: v.pipe(v.string(), v.description('The unique Object ID (OID).')),
      Postcode: v.pipe(v.string(), v.description('Branch address postcode.')),
      WebAddress: v.pipe(v.string(), v.description('Branch web address.')),
    }),
  ),
  v.description('Defines a single branch of a client.'),
)

export type BranchModel = v.InferOutput<typeof BranchModelSchema>

export const BranchModelResultsSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of results available for all pages'),
      ),
      Data: v.pipe(
        v.array(BranchModelSchema),
        v.description('The resulting data returned from the paged query range'),
      ),
    }),
  ),
  v.description('Holds results from a paged query returning BranchModel values'),
)

export type BranchModelResults = v.InferOutput<typeof BranchModelResultsSchema>

export const KeyValuePairStringStringSchema = v.partial(
  v.object({ key: v.string(), value: v.string() }),
)

export type KeyValuePairStringString = v.InferOutput<typeof KeyValuePairStringStringSchema>

export const LandlordAccountingEntryModelSchema = v.pipe(
  v.partial(
    v.object({
      Amount: v.pipe(v.number(), v.description('Amount')),
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Payment Date'),
      ),
      Description: v.pipe(v.string(), v.description('Description.')),
      TransactionNumber: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Transaction Number'),
      ),
    }),
  ),
  v.description('Landlord Accounting - Finance Entry'),
)

export type LandlordAccountingEntryModel = v.InferOutput<typeof LandlordAccountingEntryModelSchema>

export const LandlordAccountingInvoiceModelSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Payment Date'),
      ),
      InvoiceID: v.pipe(v.string(), v.description('Transaction Number')),
      IsMaintenanceInvoice: v.pipe(
        v.boolean(),
        v.description('Does this invoice contain contractor payments?'),
      ),
    }),
  ),
  v.description('Invoices'),
)

export type LandlordAccountingInvoiceModel = v.InferOutput<
  typeof LandlordAccountingInvoiceModelSchema
>

export const LandlordAccountingModelSchema = v.pipe(
  v.partial(
    v.object({
      AccountBalance: v.pipe(v.number(), v.description('Account Balance')),
      LastPayment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last Payment Made'),
      ),
      PaymentHistory: v.pipe(
        v.array(LandlordAccountingEntryModelSchema),
        v.description('Payment History'),
      ),
      Statements: v.pipe(
        v.array(LandlordAccountingInvoiceModelSchema),
        v.description('Statements'),
      ),
    }),
  ),
  v.description('Landlord Accounting'),
)

export type LandlordAccountingModel = v.InferOutput<typeof LandlordAccountingModelSchema>

export const LandlordChaseNoteModelSchema = v.pipe(
  v.partial(
    v.object({
      Date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Created Date'),
      ),
      Note: v.pipe(v.string(), v.description('Note.')),
      NoteType: v.pipe(v.string(), v.description('Note Type')),
      TenantID: v.pipe(v.string(), v.description('Tenant')),
    }),
  ),
  v.description('Landlord Arrears Chase Note.'),
)

export type LandlordChaseNoteModel = v.InferOutput<typeof LandlordChaseNoteModelSchema>

export const LandlordCrmEntrySchema = v.pipe(
  v.partial(
    v.object({
      BranchID: v.string(),
      GlobalReference: v.string(),
      Name: v.string(),
      OID: v.string(),
    }),
  ),
  v.description('Class for Landlord CRM Entries'),
)

export type LandlordCrmEntry = v.InferOutput<typeof LandlordCrmEntrySchema>

export const LandlordDetailsModelSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.pipe(v.string(), v.description('Address')),
      Email: v.pipe(v.string(), v.description('Email')),
      GlobalReference: v.pipe(v.string(), v.description('User Friendly ID')),
      ID: v.pipe(v.string(), v.description('ID')),
      Mobile: v.pipe(v.string(), v.description('Mobile')),
      Name: v.pipe(v.string(), v.description('Name')),
      Phone: v.pipe(v.string(), v.description('Phone')),
    }),
  ),
  v.description('Landlord Details'),
)

export type LandlordDetailsModel = v.InferOutput<typeof LandlordDetailsModelSchema>

export const LandlordLettingsInspectionModelSchema = v.pipe(
  v.partial(
    v.object({
      InspectionDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('InspectionDate'),
      ),
      Notes: v.pipe(v.string(), v.description('Notes')),
    }),
  ),
  v.description('Lettings Inspection'),
)

export type LandlordLettingsInspectionModel = v.InferOutput<
  typeof LandlordLettingsInspectionModelSchema
>

export const LettingsLandlordDocumentSchema = v.pipe(
  v.partial(
    v.object({
      FileName: v.pipe(v.string(), v.description('File Name')),
      FileSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File Size Bytes'),
      ),
      ID: v.pipe(v.string(), v.description('ID')),
      MIMEType: v.pipe(v.string(), v.description('MIME Type')),
      Note: v.pipe(v.string(), v.description('Document Note')),
    }),
  ),
  v.description('Document details.'),
)

export type LettingsLandlordDocument = v.InferOutput<typeof LettingsLandlordDocumentSchema>

export const LandlordMaintenanceCertificateModelSchema = v.pipe(
  v.partial(
    v.object({
      Due: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Due'),
      ),
      Files: v.pipe(v.array(LettingsLandlordDocumentSchema), v.description('Files')),
      Status: v.pipe(v.string(), v.description('Status.')),
      Type: v.pipe(v.string(), v.description('Type')),
    }),
  ),
  v.description('Maintenance Certificate'),
)

export type LandlordMaintenanceCertificateModel = v.InferOutput<
  typeof LandlordMaintenanceCertificateModelSchema
>

export const LandlordMaintenanceJobNoteModelSchema = v.pipe(
  v.partial(
    v.object({
      CreatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Created At:-'),
      ),
      NoteContents: v.pipe(v.string(), v.description('Note Contents:-')),
      OID: v.pipe(v.string(), v.description('Job ID:-')),
    }),
  ),
  v.description('Maintenance Job Note Helper Model:-'),
)

export type LandlordMaintenanceJobNoteModel = v.InferOutput<
  typeof LandlordMaintenanceJobNoteModelSchema
>

export const LandlordMaintenanceJobModelSchema = v.pipe(
  v.partial(
    v.object({
      AssignedTo: v.pipe(v.string(), v.description('AssignedTo')),
      ClosedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Job Closed Date:-'),
        v.metadata({ readOnly: true }),
      ),
      Description: v.pipe(v.string(), v.description('Description')),
      MaintenanceNotes: v.array(LandlordMaintenanceJobNoteModelSchema),
      Property: v.pipe(v.string(), v.description('Property')),
      Reported: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Reported'),
      ),
      Status: v.pipe(v.string(), v.description('Status')),
    }),
  ),
  v.description('Maintenance Job'),
)

export type LandlordMaintenanceJobModel = v.InferOutput<typeof LandlordMaintenanceJobModelSchema>

export const LandlordMaintenanceModelSchema = v.pipe(
  v.partial(
    v.object({
      Jobs: v.pipe(v.array(LandlordMaintenanceJobModelSchema), v.description('Maintenance Jobs.')),
    }),
  ),
  v.description('Landlord Maintenance'),
)

export type LandlordMaintenanceModel = v.InferOutput<typeof LandlordMaintenanceModelSchema>

export const LandlordMaintenancePreferenceModelSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('Name')),
      Notes: v.pipe(v.string(), v.description('Notes.')),
      Type: v.pipe(v.string(), v.description('Type')),
    }),
  ),
  v.description('Maintenance Preference'),
)

export type LandlordMaintenancePreferenceModel = v.InferOutput<
  typeof LandlordMaintenancePreferenceModelSchema
>

export const LandlordPhotoModelSchema = v.pipe(
  v.partial(
    v.object({
      ETag: v.pipe(
        v.string(),
        v.description('A unique identifier defining the object and change revision.'),
      ),
      FileName: v.pipe(v.string(), v.description('The file name.')),
      OID: v.pipe(v.string(), v.description('The unique Object ID (OID).')),
      PhotoType: v.pipe(
        v.picklist(['Photo', 'Map', 'FloorPlan', 'SiteMap', 'AerialPhoto']),
        v.description('The photo type.'),
      ),
    }),
  ),
  v.description('Stores a photo related to a property structure.'),
)

export type LandlordPhotoModel = v.InferOutput<typeof LandlordPhotoModelSchema>

export const LandlordPhotoModelResultsSchema = v.pipe(
  v.partial(
    v.object({
      Count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of results available for all pages'),
      ),
      Data: v.pipe(
        v.array(LandlordPhotoModelSchema),
        v.description('The resulting data returned from the paged query range'),
      ),
    }),
  ),
  v.description('Holds results from a paged query returning LandlordPhotoModel values'),
)

export type LandlordPhotoModelResults = v.InferOutput<typeof LandlordPhotoModelResultsSchema>

export const LandlordProfitLossRowModelSchema = v.pipe(
  v.partial(
    v.object({
      MonthTotals: v.pipe(v.array(KeyValuePairStringStringSchema), v.description('Month Totals')),
      NominalCode: v.pipe(v.string(), v.description('Nominal Code')),
      Title: v.pipe(v.string(), v.description('Title of the values.')),
      Total: v.pipe(v.string(), v.description('Total for all months.')),
    }),
  ),
  v.description('Class for a group of entries.'),
)

export type LandlordProfitLossRowModel = v.InferOutput<typeof LandlordProfitLossRowModelSchema>

export const LandlordProfitLossSectionModelSchema = v.pipe(
  v.partial(
    v.object({ Rows: v.pipe(v.array(LandlordProfitLossRowModelSchema), v.description('Rows.')) }),
  ),
  v.description('Class for a group of entries.'),
)

export type LandlordProfitLossSectionModel = v.InferOutput<
  typeof LandlordProfitLossSectionModelSchema
>

export const LandlordProfitLossModelSchema = v.pipe(
  v.partial(
    v.object({
      DirectCosts: LandlordProfitLossSectionModelSchema,
      GrossProfitLoss: LandlordProfitLossSectionModelSchema,
      Income: LandlordProfitLossSectionModelSchema,
    }),
  ),
  v.description('Class to represent proffit loss report.'),
)

export type LandlordProfitLossModel = v.InferOutput<typeof LandlordProfitLossModelSchema>

export const LandlordRentOustandingItemSchema = v.pipe(
  v.partial(
    v.object({
      DebtDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Days since the tenant went into arrears'),
      ),
      OutstandingRent: v.pipe(v.number(), v.description('Outstanding Rent')),
      Property: v.pipe(v.string(), v.description('Property')),
      Tenant: v.pipe(v.string(), v.description('Tenant')),
      TenantID: v.pipe(v.string(), v.description('TenantID')),
    }),
  ),
  v.description('Outstanding Rent'),
)

export type LandlordRentOustandingItem = v.InferOutput<typeof LandlordRentOustandingItemSchema>

export const LandlordRentArrearsModelSchema = v.pipe(
  v.partial(
    v.object({
      ChaseNotes: v.pipe(v.array(LandlordChaseNoteModelSchema), v.description('Chase Notes')),
      RentCollected: v.pipe(v.number(), v.description('Rent Collected')),
      RentOutstanding: v.pipe(
        v.array(LandlordRentOustandingItemSchema),
        v.description('Outstanding Rent'),
      ),
      TotalRentArrears: v.pipe(v.number(), v.description('Rent Arrears')),
    }),
  ),
  v.description('Landlord Rent Arrears.'),
)

export type LandlordRentArrearsModel = v.InferOutput<typeof LandlordRentArrearsModelSchema>

export const LandlordSettingsModelSchema = v.pipe(
  v.partial(
    v.object({
      LinkedAccounts: v.pipe(v.array(LandlordDetailsModelSchema), v.description('Linked Accounts')),
    }),
  ),
  v.description('Landlord Settings'),
)

export type LandlordSettingsModel = v.InferOutput<typeof LandlordSettingsModelSchema>

export const LandlordSummaryTenancyModelSchema = v.pipe(
  v.partial(
    v.object({
      Bond: v.pipe(v.number(), v.description('Bomd')),
      BranchID: v.pipe(v.string(), v.description('The Tenancy Branch ID')),
      Description: v.pipe(v.string(), v.description('Description.')),
      GlobalReference: v.pipe(v.string(), v.description('User Friendly ID')),
      ID: v.pipe(v.string(), v.description('ID')),
      MaintenanceJobs: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maintenance Jobs.'),
      ),
      ManagedRent: v.pipe(v.boolean(), v.description('State of the tenancy')),
      PropertyAddress: v.pipe(v.string(), v.description('Display Property Address')),
      Rent: v.pipe(v.string(), v.description('Rent')),
      RentArrears: v.pipe(v.number(), v.description('Rent Arrears')),
      RentCollected: v.pipe(v.number(), v.description('Rent Arrears')),
      TenancyProperty: v.pipe(v.string(), v.description('Tenancy Property')),
      TenancyState: v.pipe(v.string(), v.description('State of the tenancy')),
    }),
  ),
  v.description('Landlord Summary - Landing Page.'),
)

export type LandlordSummaryTenancyModel = v.InferOutput<typeof LandlordSummaryTenancyModelSchema>

export const LandlordSummaryModelSchema = v.pipe(
  v.partial(
    v.object({
      AccountBalance: v.pipe(v.number(), v.description('Account Balance')),
      LastPayment: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last Payment Made'),
      ),
      Tenancies: v.pipe(v.array(LandlordSummaryTenancyModelSchema), v.description('Tenancies')),
      TotalRentArrears: v.pipe(v.number(), v.description('Rent Arrears')),
    }),
  ),
  v.description('Landlord Summary - Landing Page.'),
)

export type LandlordSummaryModel = v.InferOutput<typeof LandlordSummaryModelSchema>

export const LandlordTenancyModelSchema = v.pipe(
  v.partial(
    v.object({
      ActualEndDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Actual End Date'),
      ),
      Beds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Beds'),
      ),
      Bond: v.pipe(v.number(), v.description('Bond')),
      BranchID: v.pipe(v.string(), v.description('The tenancy branch ID:-')),
      Certificates: v.pipe(
        v.array(LandlordMaintenanceCertificateModelSchema),
        v.description('Maintenance Certificates.'),
      ),
      Documents: v.pipe(
        v.array(LettingsLandlordDocumentSchema),
        v.description('Tenancy documents:-'),
      ),
      FixedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Fixed Date'),
      ),
      GlobalReference: v.pipe(v.string(), v.description('User Friendly ID')),
      ID: v.pipe(v.string(), v.description('ID')),
      Inspections: v.pipe(
        v.array(LandlordLettingsInspectionModelSchema),
        v.description('Inspections'),
      ),
      ManagedRent: v.pipe(v.boolean(), v.description('State of the tenancy')),
      Preferences: v.pipe(
        v.array(LandlordMaintenancePreferenceModelSchema),
        v.description('Maintenance Preferences.'),
      ),
      PreviousRentAmount: v.pipe(v.number(), v.description('Previous Rent Amount')),
      PropertyAddress: v.pipe(v.string(), v.description('Display Property Address')),
      Rent: v.pipe(v.string(), v.description('Rent')),
      RentAmount: v.pipe(v.number(), v.description('Rent Amount')),
      StartDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start Date'),
      ),
      TenancyProperty: v.pipe(v.string(), v.description('Tenancy Property')),
      TenancyState: v.pipe(v.string(), v.description('State of the tenancy')),
      Tenants: v.pipe(v.array(v.string()), v.description('Tenants')),
    }),
  ),
  v.description('Landlord Tenancy Model.'),
)

export type LandlordTenancyModel = v.InferOutput<typeof LandlordTenancyModelSchema>

export const ObjectSchema = v.partial(v.object({}))

export type Object = v.InferOutput<typeof ObjectSchema>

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
  param: v.object({ shortName: v.string() }),
  query: v.object({
    offset: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    count: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BranchModelResultsSchema,
})

export const getV2CustomerShortNameBranchBranchesBranchIDHandler = defineHandler({
  param: v.object({ shortName: v.string(), branchID: v.string() }),
  response: BranchModelSchema,
})

export const getV2CustomerShortNameLandlordAccountingHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordAccountingModelSchema,
})

export const getV2CustomerShortNameLandlordDocumentHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), ID: v.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordInventoryHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), tenancyID: v.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordInvoiceHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), invoiceID: v.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordLandlordcrmentriesHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: v.array(LandlordCrmEntrySchema),
})

export const getV2CustomerShortNameLandlordMaintenanceHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordMaintenanceModelSchema,
})

export const getV2CustomerShortNameLandlordProfitlossHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordProfitLossModelSchema,
})

export const getV2CustomerShortNameLandlordRentarrearsHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordRentArrearsModelSchema,
})

export const getV2CustomerShortNameLandlordSasHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({
    token: v.string(),
    yearEnd: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordSettingsHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordSettingsModelSchema,
})

export const getV2CustomerShortNameLandlordSummaryHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: LandlordSummaryModelSchema,
})

export const getV2CustomerShortNameLandlordTenancyHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), tenancyID: v.string() }),
  response: LandlordTenancyModelSchema,
})

export const postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({
    token: v.string(),
    tenancyID: v.string(),
    name: v.string(),
    notes: v.string(),
  }),
  response: v.string(),
})

export const getV2CustomerShortNameLandlordTenancyagreementHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), tenancyID: v.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNamePhotoDownloadHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({
    token: v.string(),
    photoID: v.string(),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: ObjectSchema,
})

export const getV2CustomerShortNamePropertyPropertyIDPhotosHandler = defineHandler({
  param: v.object({ shortName: v.string(), propertyID: v.string() }),
  query: v.object({
    token: v.string(),
    offset: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    count: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: LandlordPhotoModelResultsSchema,
})

export const getV2CustomerShortNameSessionHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
  response: v.string(),
})

export const postV2CustomerShortNameSessionHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ username: v.string(), password: v.string() }),
  response: v.string(),
})

export const deleteV2CustomerShortNameSessionHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string() }),
})

export const postV2CustomerShortNameSessionCreatelandlordloginHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({
    email: v.string(),
    title: v.string(),
    forename: v.string(),
    surname: v.string(),
    propertyAddress: v.string(),
    contactDetails: v.string(),
    branchID: v.optional(v.string()),
  }),
})

export const putV2CustomerShortNameSessionPasswordHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ token: v.string(), oldPassword: v.string(), newPassword: v.string() }),
})

export const postV2CustomerShortNameSessionResetpasswordHandler = defineHandler({
  param: v.object({ shortName: v.string() }),
  query: v.object({ email: v.string() }),
})
