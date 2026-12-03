import { t } from 'elysia'

export const RequiredHeaderParamsSchema = t.String()

export const SummarizeErrorsParamsSchema = t.Boolean({ default: false })

export const UnitdpParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IfModifiedSinceParamsSchema = t.Date()

export const IdempotencyKeyParamsSchema = t.String()

export const AllowBackordersParamsSchema = t.Boolean()

export const IncludeOnlineParamsSchema = t.Boolean({ default: false })

export const SummaryOnlyParamsSchema = t.Boolean({ default: false })

export const SearchTermParamsSchema = t.String()

export const FromDateParamsSchema = t.Date()

export const ToDateParamsSchema = t.Date()

export const PageSizeParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AccountIDParamsSchema = t.String({ format: 'uuid' })

export const AllocationIDParamsSchema = t.String({ format: 'uuid' })

export const AttachmentIDParamsSchema = t.String({ format: 'uuid' })

export const ContentTypeParamsSchema = t.String()

export const FileNameParamsSchema = t.String()

export const BatchPaymentIDParamsSchema = t.String({ format: 'uuid' })

export const BankTransactionIDParamsSchema = t.String({ format: 'uuid' })

export const BankTransferIDParamsSchema = t.String({ format: 'uuid' })

export const BrandingThemeIDParamsSchema = t.String({ format: 'uuid' })

export const BudgetIDParamsSchema = t.String({ format: 'uuid' })

export const ContactIDParamsSchema = t.String({ format: 'uuid' })

export const ContactGroupIDParamsSchema = t.String({ format: 'uuid' })

export const CreditNoteIDParamsSchema = t.String({ format: 'uuid' })

export const EmployeeIDParamsSchema = t.String({ format: 'uuid' })

export const ExpenseClaimIDParamsSchema = t.String({ format: 'uuid' })

export const InvoiceIDParamsSchema = t.String({ format: 'uuid' })

export const ItemIDParamsSchema = t.String({ format: 'uuid' })

export const JournalIDParamsSchema = t.String({ format: 'uuid' })

export const JournalNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LinkedTransactionIDParamsSchema = t.String({ format: 'uuid' })

export const ManualJournalIDParamsSchema = t.String({ format: 'uuid' })

export const OrganisationIDParamsSchema = t.String({ format: 'uuid' })

export const OverpaymentIDParamsSchema = t.String({ format: 'uuid' })

export const PaymentIDParamsSchema = t.String({ format: 'uuid' })

export const PrepaymentIDParamsSchema = t.String({ format: 'uuid' })

export const PurchaseOrderIDParamsSchema = t.String({ format: 'uuid' })

export const QuoteIDParamsSchema = t.String({ format: 'uuid' })

export const ReceiptIDParamsSchema = t.String({ format: 'uuid' })

export const RepeatingInvoiceIDParamsSchema = t.String({ format: 'uuid' })

export const TrackingCategoryIDParamsSchema = t.String({ format: 'uuid' })

export const TrackingOptionIDParamsSchema = t.String({ format: 'uuid' })

export const UserIDParamsSchema = t.String({ format: 'uuid' })

export const TaxTypeParamsSchema = t.String()
