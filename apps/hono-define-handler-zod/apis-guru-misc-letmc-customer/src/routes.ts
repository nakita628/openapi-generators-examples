import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BranchModelSchema = z
  .object({
    Address1: z.string().meta({ description: 'Branch address line 1.' }).exactOptional(),
    Address2: z.string().meta({ description: 'Branch address line 2.' }).exactOptional(),
    Address3: z.string().meta({ description: 'Branch address line 3.' }).exactOptional(),
    Address4: z.string().meta({ description: 'Branch address line 4.' }).exactOptional(),
    CompanyName: z
      .string()
      .meta({
        description:
          'The relevant company name, if not the one specified on the branch then the one on company.',
      })
      .exactOptional(),
    County: z.string().meta({ description: 'County' }).exactOptional(),
    EMailAddress: z.string().meta({ description: 'Branch email address.' }).exactOptional(),
    ETag: z
      .string()
      .meta({ description: 'A unique identifier defining the object and change revision.' })
      .exactOptional(),
    FaxPhone: z.string().meta({ description: 'Branch fax phone number.' }).exactOptional(),
    LandPhone: z.string().meta({ description: 'Branch land phone number.' }).exactOptional(),
    Name: z.string().meta({ description: 'The branch name.' }).exactOptional(),
    OID: z.string().meta({ description: 'The unique Object ID (OID).' }).exactOptional(),
    Postcode: z.string().meta({ description: 'Branch address postcode.' }).exactOptional(),
    WebAddress: z.string().meta({ description: 'Branch web address.' }).exactOptional(),
  })
  .meta({ description: 'Defines a single branch of a client.' })

export type BranchModel = z.infer<typeof BranchModelSchema>

export const BranchModelResultsSchema = z
  .object({
    Count: z
      .int32()
      .meta({ description: 'The total number of results available for all pages' })
      .exactOptional(),
    Data: z
      .array(BranchModelSchema)
      .meta({ description: 'The resulting data returned from the paged query range' })
      .exactOptional(),
  })
  .meta({ description: 'Holds results from a paged query returning BranchModel values' })

export type BranchModelResults = z.infer<typeof BranchModelResultsSchema>

export const KeyValuePairStringStringSchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type KeyValuePairStringString = z.infer<typeof KeyValuePairStringStringSchema>

export const LandlordAccountingEntryModelSchema = z
  .object({
    Amount: z.number().meta({ description: 'Amount' }).exactOptional(),
    Date: z.iso.datetime({ offset: true }).meta({ description: 'Payment Date' }).exactOptional(),
    Description: z.string().meta({ description: 'Description.' }).exactOptional(),
    TransactionNumber: z.int32().meta({ description: 'Transaction Number' }).exactOptional(),
  })
  .meta({ description: 'Landlord Accounting - Finance Entry' })

export type LandlordAccountingEntryModel = z.infer<typeof LandlordAccountingEntryModelSchema>

export const LandlordAccountingInvoiceModelSchema = z
  .object({
    Date: z.iso.datetime({ offset: true }).meta({ description: 'Payment Date' }).exactOptional(),
    InvoiceID: z.string().meta({ description: 'Transaction Number' }).exactOptional(),
    IsMaintenanceInvoice: z
      .boolean()
      .meta({ description: 'Does this invoice contain contractor payments?' })
      .exactOptional(),
  })
  .meta({ description: 'Invoices' })

export type LandlordAccountingInvoiceModel = z.infer<typeof LandlordAccountingInvoiceModelSchema>

export const LandlordAccountingModelSchema = z
  .object({
    AccountBalance: z.number().meta({ description: 'Account Balance' }).exactOptional(),
    LastPayment: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last Payment Made' })
      .exactOptional(),
    PaymentHistory: z
      .array(LandlordAccountingEntryModelSchema)
      .meta({ description: 'Payment History' })
      .exactOptional(),
    Statements: z
      .array(LandlordAccountingInvoiceModelSchema)
      .meta({ description: 'Statements' })
      .exactOptional(),
  })
  .meta({ description: 'Landlord Accounting' })

export type LandlordAccountingModel = z.infer<typeof LandlordAccountingModelSchema>

export const LandlordChaseNoteModelSchema = z
  .object({
    Date: z.iso.datetime({ offset: true }).meta({ description: 'Created Date' }).exactOptional(),
    Note: z.string().meta({ description: 'Note.' }).exactOptional(),
    NoteType: z.string().meta({ description: 'Note Type' }).exactOptional(),
    TenantID: z.string().meta({ description: 'Tenant' }).exactOptional(),
  })
  .meta({ description: 'Landlord Arrears Chase Note.' })

export type LandlordChaseNoteModel = z.infer<typeof LandlordChaseNoteModelSchema>

export const LandlordCrmEntrySchema = z
  .object({
    BranchID: z.string().exactOptional(),
    GlobalReference: z.string().exactOptional(),
    Name: z.string().exactOptional(),
    OID: z.string().exactOptional(),
  })
  .meta({ description: 'Class for Landlord CRM Entries' })

export type LandlordCrmEntry = z.infer<typeof LandlordCrmEntrySchema>

export const LandlordDetailsModelSchema = z
  .object({
    Address: z.string().meta({ description: 'Address' }).exactOptional(),
    Email: z.string().meta({ description: 'Email' }).exactOptional(),
    GlobalReference: z.string().meta({ description: 'User Friendly ID' }).exactOptional(),
    ID: z.string().meta({ description: 'ID' }).exactOptional(),
    Mobile: z.string().meta({ description: 'Mobile' }).exactOptional(),
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    Phone: z.string().meta({ description: 'Phone' }).exactOptional(),
  })
  .meta({ description: 'Landlord Details' })

export type LandlordDetailsModel = z.infer<typeof LandlordDetailsModelSchema>

export const LandlordLettingsInspectionModelSchema = z
  .object({
    InspectionDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'InspectionDate' })
      .exactOptional(),
    Notes: z.string().meta({ description: 'Notes' }).exactOptional(),
  })
  .meta({ description: 'Lettings Inspection' })

export type LandlordLettingsInspectionModel = z.infer<typeof LandlordLettingsInspectionModelSchema>

export const LettingsLandlordDocumentSchema = z
  .object({
    FileName: z.string().meta({ description: 'File Name' }).exactOptional(),
    FileSize: z.int32().meta({ description: 'File Size Bytes' }).exactOptional(),
    ID: z.string().meta({ description: 'ID' }).exactOptional(),
    MIMEType: z.string().meta({ description: 'MIME Type' }).exactOptional(),
    Note: z.string().meta({ description: 'Document Note' }).exactOptional(),
  })
  .meta({ description: 'Document details.' })

export type LettingsLandlordDocument = z.infer<typeof LettingsLandlordDocumentSchema>

export const LandlordMaintenanceCertificateModelSchema = z
  .object({
    Due: z.iso.datetime({ offset: true }).meta({ description: 'Due' }).exactOptional(),
    Files: z.array(LettingsLandlordDocumentSchema).meta({ description: 'Files' }).exactOptional(),
    Status: z.string().meta({ description: 'Status.' }).exactOptional(),
    Type: z.string().meta({ description: 'Type' }).exactOptional(),
  })
  .meta({ description: 'Maintenance Certificate' })

export type LandlordMaintenanceCertificateModel = z.infer<
  typeof LandlordMaintenanceCertificateModelSchema
>

export const LandlordMaintenanceJobNoteModelSchema = z
  .object({
    CreatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Created At:-' })
      .exactOptional(),
    NoteContents: z.string().meta({ description: 'Note Contents:-' }).exactOptional(),
    OID: z.string().meta({ description: 'Job ID:-' }).exactOptional(),
  })
  .meta({ description: 'Maintenance Job Note Helper Model:-' })

export type LandlordMaintenanceJobNoteModel = z.infer<typeof LandlordMaintenanceJobNoteModelSchema>

export const LandlordMaintenanceJobModelSchema = z
  .object({
    AssignedTo: z.string().meta({ description: 'AssignedTo' }).exactOptional(),
    ClosedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Job Closed Date:-', readOnly: true })
      .exactOptional(),
    Description: z.string().meta({ description: 'Description' }).exactOptional(),
    MaintenanceNotes: z.array(LandlordMaintenanceJobNoteModelSchema).exactOptional(),
    Property: z.string().meta({ description: 'Property' }).exactOptional(),
    Reported: z.iso.datetime({ offset: true }).meta({ description: 'Reported' }).exactOptional(),
    Status: z.string().meta({ description: 'Status' }).exactOptional(),
  })
  .meta({ description: 'Maintenance Job' })

export type LandlordMaintenanceJobModel = z.infer<typeof LandlordMaintenanceJobModelSchema>

export const LandlordMaintenanceModelSchema = z
  .object({
    Jobs: z
      .array(LandlordMaintenanceJobModelSchema)
      .meta({ description: 'Maintenance Jobs.' })
      .exactOptional(),
  })
  .meta({ description: 'Landlord Maintenance' })

export type LandlordMaintenanceModel = z.infer<typeof LandlordMaintenanceModelSchema>

export const LandlordMaintenancePreferenceModelSchema = z
  .object({
    Name: z.string().meta({ description: 'Name' }).exactOptional(),
    Notes: z.string().meta({ description: 'Notes.' }).exactOptional(),
    Type: z.string().meta({ description: 'Type' }).exactOptional(),
  })
  .meta({ description: 'Maintenance Preference' })

export type LandlordMaintenancePreferenceModel = z.infer<
  typeof LandlordMaintenancePreferenceModelSchema
>

export const LandlordPhotoModelSchema = z
  .object({
    ETag: z
      .string()
      .meta({ description: 'A unique identifier defining the object and change revision.' })
      .exactOptional(),
    FileName: z.string().meta({ description: 'The file name.' }).exactOptional(),
    OID: z.string().meta({ description: 'The unique Object ID (OID).' }).exactOptional(),
    PhotoType: z
      .enum(['Photo', 'Map', 'FloorPlan', 'SiteMap', 'AerialPhoto'])
      .meta({ description: 'The photo type.' })
      .exactOptional(),
  })
  .meta({ description: 'Stores a photo related to a property structure.' })

export type LandlordPhotoModel = z.infer<typeof LandlordPhotoModelSchema>

export const LandlordPhotoModelResultsSchema = z
  .object({
    Count: z
      .int32()
      .meta({ description: 'The total number of results available for all pages' })
      .exactOptional(),
    Data: z
      .array(LandlordPhotoModelSchema)
      .meta({ description: 'The resulting data returned from the paged query range' })
      .exactOptional(),
  })
  .meta({ description: 'Holds results from a paged query returning LandlordPhotoModel values' })

export type LandlordPhotoModelResults = z.infer<typeof LandlordPhotoModelResultsSchema>

export const LandlordProfitLossRowModelSchema = z
  .object({
    MonthTotals: z
      .array(KeyValuePairStringStringSchema)
      .meta({ description: 'Month Totals' })
      .exactOptional(),
    NominalCode: z.string().meta({ description: 'Nominal Code' }).exactOptional(),
    Title: z.string().meta({ description: 'Title of the values.' }).exactOptional(),
    Total: z.string().meta({ description: 'Total for all months.' }).exactOptional(),
  })
  .meta({ description: 'Class for a group of entries.' })

export type LandlordProfitLossRowModel = z.infer<typeof LandlordProfitLossRowModelSchema>

export const LandlordProfitLossSectionModelSchema = z
  .object({
    Rows: z.array(LandlordProfitLossRowModelSchema).meta({ description: 'Rows.' }).exactOptional(),
  })
  .meta({ description: 'Class for a group of entries.' })

export type LandlordProfitLossSectionModel = z.infer<typeof LandlordProfitLossSectionModelSchema>

export const LandlordProfitLossModelSchema = z
  .object({
    DirectCosts: LandlordProfitLossSectionModelSchema.exactOptional(),
    GrossProfitLoss: LandlordProfitLossSectionModelSchema.exactOptional(),
    Income: LandlordProfitLossSectionModelSchema.exactOptional(),
  })
  .meta({ description: 'Class to represent proffit loss report.' })

export type LandlordProfitLossModel = z.infer<typeof LandlordProfitLossModelSchema>

export const LandlordRentOustandingItemSchema = z
  .object({
    DebtDays: z
      .int32()
      .meta({ description: 'Days since the tenant went into arrears' })
      .exactOptional(),
    OutstandingRent: z.number().meta({ description: 'Outstanding Rent' }).exactOptional(),
    Property: z.string().meta({ description: 'Property' }).exactOptional(),
    Tenant: z.string().meta({ description: 'Tenant' }).exactOptional(),
    TenantID: z.string().meta({ description: 'TenantID' }).exactOptional(),
  })
  .meta({ description: 'Outstanding Rent' })

export type LandlordRentOustandingItem = z.infer<typeof LandlordRentOustandingItemSchema>

export const LandlordRentArrearsModelSchema = z
  .object({
    ChaseNotes: z
      .array(LandlordChaseNoteModelSchema)
      .meta({ description: 'Chase Notes' })
      .exactOptional(),
    RentCollected: z.number().meta({ description: 'Rent Collected' }).exactOptional(),
    RentOutstanding: z
      .array(LandlordRentOustandingItemSchema)
      .meta({ description: 'Outstanding Rent' })
      .exactOptional(),
    TotalRentArrears: z.number().meta({ description: 'Rent Arrears' }).exactOptional(),
  })
  .meta({ description: 'Landlord Rent Arrears.' })

export type LandlordRentArrearsModel = z.infer<typeof LandlordRentArrearsModelSchema>

export const LandlordSettingsModelSchema = z
  .object({
    LinkedAccounts: z
      .array(LandlordDetailsModelSchema)
      .meta({ description: 'Linked Accounts' })
      .exactOptional(),
  })
  .meta({ description: 'Landlord Settings' })

export type LandlordSettingsModel = z.infer<typeof LandlordSettingsModelSchema>

export const LandlordSummaryTenancyModelSchema = z
  .object({
    Bond: z.number().meta({ description: 'Bomd' }).exactOptional(),
    BranchID: z.string().meta({ description: 'The Tenancy Branch ID' }).exactOptional(),
    Description: z.string().meta({ description: 'Description.' }).exactOptional(),
    GlobalReference: z.string().meta({ description: 'User Friendly ID' }).exactOptional(),
    ID: z.string().meta({ description: 'ID' }).exactOptional(),
    MaintenanceJobs: z.int32().meta({ description: 'Maintenance Jobs.' }).exactOptional(),
    ManagedRent: z.boolean().meta({ description: 'State of the tenancy' }).exactOptional(),
    PropertyAddress: z.string().meta({ description: 'Display Property Address' }).exactOptional(),
    Rent: z.string().meta({ description: 'Rent' }).exactOptional(),
    RentArrears: z.number().meta({ description: 'Rent Arrears' }).exactOptional(),
    RentCollected: z.number().meta({ description: 'Rent Arrears' }).exactOptional(),
    TenancyProperty: z.string().meta({ description: 'Tenancy Property' }).exactOptional(),
    TenancyState: z.string().meta({ description: 'State of the tenancy' }).exactOptional(),
  })
  .meta({ description: 'Landlord Summary - Landing Page.' })

export type LandlordSummaryTenancyModel = z.infer<typeof LandlordSummaryTenancyModelSchema>

export const LandlordSummaryModelSchema = z
  .object({
    AccountBalance: z.number().meta({ description: 'Account Balance' }).exactOptional(),
    LastPayment: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last Payment Made' })
      .exactOptional(),
    Tenancies: z
      .array(LandlordSummaryTenancyModelSchema)
      .meta({ description: 'Tenancies' })
      .exactOptional(),
    TotalRentArrears: z.number().meta({ description: 'Rent Arrears' }).exactOptional(),
  })
  .meta({ description: 'Landlord Summary - Landing Page.' })

export type LandlordSummaryModel = z.infer<typeof LandlordSummaryModelSchema>

export const LandlordTenancyModelSchema = z
  .object({
    ActualEndDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Actual End Date' })
      .exactOptional(),
    Beds: z.int32().meta({ description: 'Beds' }).exactOptional(),
    Bond: z.number().meta({ description: 'Bond' }).exactOptional(),
    BranchID: z.string().meta({ description: 'The tenancy branch ID:-' }).exactOptional(),
    Certificates: z
      .array(LandlordMaintenanceCertificateModelSchema)
      .meta({ description: 'Maintenance Certificates.' })
      .exactOptional(),
    Documents: z
      .array(LettingsLandlordDocumentSchema)
      .meta({ description: 'Tenancy documents:-' })
      .exactOptional(),
    FixedDate: z.iso.datetime({ offset: true }).meta({ description: 'Fixed Date' }).exactOptional(),
    GlobalReference: z.string().meta({ description: 'User Friendly ID' }).exactOptional(),
    ID: z.string().meta({ description: 'ID' }).exactOptional(),
    Inspections: z
      .array(LandlordLettingsInspectionModelSchema)
      .meta({ description: 'Inspections' })
      .exactOptional(),
    ManagedRent: z.boolean().meta({ description: 'State of the tenancy' }).exactOptional(),
    Preferences: z
      .array(LandlordMaintenancePreferenceModelSchema)
      .meta({ description: 'Maintenance Preferences.' })
      .exactOptional(),
    PreviousRentAmount: z.number().meta({ description: 'Previous Rent Amount' }).exactOptional(),
    PropertyAddress: z.string().meta({ description: 'Display Property Address' }).exactOptional(),
    Rent: z.string().meta({ description: 'Rent' }).exactOptional(),
    RentAmount: z.number().meta({ description: 'Rent Amount' }).exactOptional(),
    StartDate: z.iso.datetime({ offset: true }).meta({ description: 'Start Date' }).exactOptional(),
    TenancyProperty: z.string().meta({ description: 'Tenancy Property' }).exactOptional(),
    TenancyState: z.string().meta({ description: 'State of the tenancy' }).exactOptional(),
    Tenants: z.array(z.string()).meta({ description: 'Tenants' }).exactOptional(),
  })
  .meta({ description: 'Landlord Tenancy Model.' })

export type LandlordTenancyModel = z.infer<typeof LandlordTenancyModelSchema>

export const ObjectSchema = z.object({})

export type Object = z.infer<typeof ObjectSchema>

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
  param: z.object({ shortName: z.string() }),
  query: z.object({
    offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    count: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BranchModelResultsSchema,
})

export const getV2CustomerShortNameBranchBranchesBranchIDHandler = defineHandler({
  param: z.object({ shortName: z.string(), branchID: z.string() }),
  response: BranchModelSchema,
})

export const getV2CustomerShortNameLandlordAccountingHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordAccountingModelSchema,
})

export const getV2CustomerShortNameLandlordDocumentHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), ID: z.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordInventoryHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), tenancyID: z.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordInvoiceHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), invoiceID: z.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordLandlordcrmentriesHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: z.array(LandlordCrmEntrySchema),
})

export const getV2CustomerShortNameLandlordMaintenanceHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordMaintenanceModelSchema,
})

export const getV2CustomerShortNameLandlordProfitlossHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordProfitLossModelSchema,
})

export const getV2CustomerShortNameLandlordRentarrearsHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordRentArrearsModelSchema,
})

export const getV2CustomerShortNameLandlordSasHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({
    token: z.string(),
    yearEnd: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ObjectSchema,
})

export const getV2CustomerShortNameLandlordSettingsHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordSettingsModelSchema,
})

export const getV2CustomerShortNameLandlordSummaryHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: LandlordSummaryModelSchema,
})

export const getV2CustomerShortNameLandlordTenancyHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), tenancyID: z.string() }),
  response: LandlordTenancyModelSchema,
})

export const postV2CustomerShortNameLandlordTenancyMaintenancePreferenceHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({
    token: z.string(),
    tenancyID: z.string(),
    name: z.string(),
    notes: z.string(),
  }),
  response: z.string(),
})

export const getV2CustomerShortNameLandlordTenancyagreementHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), tenancyID: z.string() }),
  response: ObjectSchema,
})

export const getV2CustomerShortNamePhotoDownloadHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({
    token: z.string(),
    photoID: z.string(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: ObjectSchema,
})

export const getV2CustomerShortNamePropertyPropertyIDPhotosHandler = defineHandler({
  param: z.object({ shortName: z.string(), propertyID: z.string() }),
  query: z.object({
    token: z.string(),
    offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    count: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: LandlordPhotoModelResultsSchema,
})

export const getV2CustomerShortNameSessionHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
  response: z.string(),
})

export const postV2CustomerShortNameSessionHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ username: z.string(), password: z.string() }),
  response: z.string(),
})

export const deleteV2CustomerShortNameSessionHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string() }),
})

export const postV2CustomerShortNameSessionCreatelandlordloginHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({
    email: z.string(),
    title: z.string(),
    forename: z.string(),
    surname: z.string(),
    propertyAddress: z.string(),
    contactDetails: z.string(),
    branchID: z.string().exactOptional(),
  }),
})

export const putV2CustomerShortNameSessionPasswordHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ token: z.string(), oldPassword: z.string(), newPassword: z.string() }),
})

export const postV2CustomerShortNameSessionResetpasswordHandler = defineHandler({
  param: z.object({ shortName: z.string() }),
  query: z.object({ email: z.string() }),
})
