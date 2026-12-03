import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActiveSchema,
  AddressSchema,
  BalanceSheetFilterSchema,
  BankAccountSchema,
  BillLineItemSchema,
  BillsSortSchema,
  CompanyNameSchema,
  CreateBillResponseSchema,
  CreateCreditNoteResponseSchema,
  CreateCustomerResponseSchema,
  CreateInvoiceItemResponseSchema,
  CreateInvoiceResponseSchema,
  CreateJournalEntryResponseSchema,
  CreateLedgerAccountResponseSchema,
  CreatePaymentResponseSchema,
  CreateSupplierResponseSchema,
  CreateTaxRateResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencyRateSchema,
  CurrencySchema,
  CustomersFilterSchema,
  DeleteBillResponseSchema,
  DeleteCreditNoteResponseSchema,
  DeleteCustomerResponseSchema,
  DeleteInvoiceResponseSchema,
  DeleteJournalEntryResponseSchema,
  DeleteLedgerAccountResponseSchema,
  DeletePaymentResponseSchema,
  DeleteSupplierResponseSchema,
  DeleteTaxRateResponseSchema,
  DownstreamIdSchema,
  EmailSchema,
  FirstNameSchema,
  GetBalanceSheetResponseSchema,
  GetBillResponseSchema,
  GetBillsResponseSchema,
  GetCompanyInfoResponseSchema,
  GetCreditNoteResponseSchema,
  GetCreditNotesResponseSchema,
  GetCustomerResponseSchema,
  GetCustomersResponseSchema,
  GetInvoiceItemResponseSchema,
  GetInvoiceItemsResponseSchema,
  GetInvoiceResponseSchema,
  GetInvoicesResponseSchema,
  GetJournalEntriesResponseSchema,
  GetJournalEntryResponseSchema,
  GetLedgerAccountResponseSchema,
  GetLedgerAccountsResponseSchema,
  GetPaymentResponseSchema,
  GetPaymentsResponseSchema,
  GetProfitAndLossResponseSchema,
  GetSupplierResponseSchema,
  GetSuppliersResponseSchema,
  GetTaxRateResponseSchema,
  GetTaxRatesResponseSchema,
  IdSchema,
  InvoiceItemsFilterSchema,
  InvoiceLineItemSchema,
  InvoicesSortSchema,
  JournalEntryLineItemSchema,
  LastNameSchema,
  LinkedCustomerSchema,
  LinkedLedgerAccountSchema,
  LinkedParentCustomerSchema,
  LinkedSupplierSchema,
  LinkedTaxRateSchema,
  MiddleNameSchema,
  PassThroughQuerySchema,
  PhoneNumberSchema,
  ProfitAndLossFilterSchema,
  QuantitySchema,
  RowVersionSchema,
  SuffixSchema,
  SuppliersFilterSchema,
  TaxInclusiveSchema,
  TaxNumberSchema,
  TaxRatesFilterSchema,
  TitleSchema,
  UnitOfMeasureSchema,
  UnitPriceSchema,
  UpdateBillResponseSchema,
  UpdateCreditNoteResponseSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceItemsResponseSchema,
  UpdateInvoiceResponseSchema,
  UpdateJournalEntryResponseSchema,
  UpdateLedgerAccountResponseSchema,
  UpdatePaymentResponseSchema,
  UpdateSupplierResponseSchema,
  UpdateTaxRateResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const accountingRouter = t.router({
  getAccountingBalanceSheet: t.procedure
    .input(
      type({
        'pass_through?': PassThroughQuerySchema,
        'filter?': BalanceSheetFilterSchema,
        'raw?': 'boolean',
      }),
    )
    .output(GetBalanceSheetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBills: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'sort?': BillsSortSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetBillsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingBills: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'balance?': type('number | null').describe('Balance of bill due.'),
        'bill_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Date bill was issued - YYYY-MM-DD.'),
        'bill_number?': 'string | null',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'deposit?': type('number | null').describe('Amount of deposit made to this bill.'),
        'downstream_id?': DownstreamIdSchema,
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
        ),
        'id?': IdSchema,
        'ledger_account?': LinkedLedgerAccountSchema,
        'line_items?': type(BillLineItemSchema).array(),
        'notes?': 'string | null',
        'paid_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
          ),
        'po_number?': type('string | null').describe(
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        ),
        'reference?': type('string | null').describe('Optional bill reference.'),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
        ).describe('Invoice status'),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'supplier?': LinkedSupplierSchema,
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'terms?': type('string | null').describe('Terms of payment.'),
        'total?': type('number | null').describe('Total amount of bill, including tax.'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this bill.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBillsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetBillResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingBillsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingBillsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'balance?': type('number | null').describe('Balance of bill due.'),
        'bill_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Date bill was issued - YYYY-MM-DD.'),
        'bill_number?': 'string | null',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'deposit?': type('number | null').describe('Amount of deposit made to this bill.'),
        'downstream_id?': DownstreamIdSchema,
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
        ),
        'ledger_account?': LinkedLedgerAccountSchema,
        'line_items?': type(BillLineItemSchema).array(),
        'notes?': 'string | null',
        'paid_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
          ),
        'po_number?': type('string | null').describe(
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        ),
        'reference?': type('string | null').describe('Optional bill reference.'),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
        ).describe('Invoice status'),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'supplier?': LinkedSupplierSchema,
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'terms?': type('string | null').describe('Terms of payment.'),
        'total?': type('number | null').describe('Total amount of bill, including tax.'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this bill.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateBillResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCompanyInfo: t.procedure
    .input(type({ 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCompanyInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotes: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetCreditNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCreditNotes: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'allocations?': type(
          type({
            'amount?': type('number | null').describe(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            'code?': 'string',
            'id?': type('string').describe(
              'Unique identifier of entity this payment should be attributed to.',
            ),
            'type?': type(
              "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
            ).describe('Type of entity this payment should be attributed to.'),
          }),
        ).array(),
        'balance?': type('number | null').describe(
          'The balance reflecting any payments made against the transaction.',
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'date_issued?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
        'date_paid?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
        id: type('string').describe('Unique identifier representing the entity'),
        'line_items?': type(InvoiceLineItemSchema).array(),
        'note?': type('string | null').describe(
          'Optional note to be associated with the credit note.',
        ),
        'number?': type('string | null').describe('Credit note number.'),
        'reference?': type('string | null').describe(
          'Optional reference message ie: Debit remittance detail.',
        ),
        'remaining_credit?': type('number | null').describe(
          'Indicates the total credit amount still available to apply towards the payment.',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'draft' | 'authorised' | 'paid' | 'voided' | 'deleted'").describe(
          'Status of credit notes',
        ),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'terms?': type('string | null').describe(
          'Optional terms to be associated with the credit note.',
        ),
        total_amount: type('number').describe('Amount of transaction'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
        'type?': type("'accounts_receivable_credit' | 'accounts_payable_credit'").describe(
          'Type of payment',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCreditNoteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCreditNotesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCreditNotesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'allocations?': type(
          type({
            'amount?': type('number | null').describe(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            'code?': 'string',
            'id?': type('string').describe(
              'Unique identifier of entity this payment should be attributed to.',
            ),
            'type?': type(
              "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
            ).describe('Type of entity this payment should be attributed to.'),
          }),
        ).array(),
        'balance?': type('number | null').describe(
          'The balance reflecting any payments made against the transaction.',
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'date_issued?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
        'date_paid?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
        'line_items?': type(InvoiceLineItemSchema).array(),
        'note?': type('string | null').describe(
          'Optional note to be associated with the credit note.',
        ),
        'number?': type('string | null').describe('Credit note number.'),
        'reference?': type('string | null').describe(
          'Optional reference message ie: Debit remittance detail.',
        ),
        'remaining_credit?': type('number | null').describe(
          'Indicates the total credit amount still available to apply towards the payment.',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'draft' | 'authorised' | 'paid' | 'voided' | 'deleted'").describe(
          'Status of credit notes',
        ),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'terms?': type('string | null').describe(
          'Optional terms to be associated with the credit note.',
        ),
        total_amount: type('number').describe('Amount of transaction'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
        'type?': type("'accounts_receivable_credit' | 'accounts_payable_credit'").describe(
          'Type of payment',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateCreditNoteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': CustomersFilterSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetCustomersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCustomers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': type(BankAccountSchema).array(),
        'company_name?': CompanyNameSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'display_id?': type('string | null').describe('Display ID'),
        'display_name?': type('string | null').describe('Display name'),
        'downstream_id?': DownstreamIdSchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        id: IdSchema,
        'individual?': type('boolean | null').describe(
          'Is this an individual or business customer',
        ),
        'last_name?': LastNameSchema,
        'middle_name?': MiddleNameSchema,
        'notes?': type('string | null').describe('Some notes about this customer'),
        'parent?': LinkedParentCustomerSchema,
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'project?': type('boolean | null').describe('If true, indicates this is a Project.'),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Customer status'),
        'suffix?': SuffixSchema,
        'tax_number?': TaxNumberSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetCustomerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCustomersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCustomersId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': type(BankAccountSchema).array(),
        'company_name?': CompanyNameSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'display_id?': type('string | null').describe('Display ID'),
        'display_name?': type('string | null').describe('Display name'),
        'downstream_id?': DownstreamIdSchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        'individual?': type('boolean | null').describe(
          'Is this an individual or business customer',
        ),
        'last_name?': LastNameSchema,
        'middle_name?': MiddleNameSchema,
        'notes?': type('string | null').describe('Some notes about this customer'),
        'parent?': LinkedParentCustomerSchema,
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'project?': type('boolean | null').describe('If true, indicates this is a Project.'),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Customer status'),
        'suffix?': SuffixSchema,
        'tax_number?': TaxNumberSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateCustomerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItems: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': InvoiceItemsFilterSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetInvoiceItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoiceItems: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'active?': ActiveSchema,
        'asset_account?': LinkedLedgerAccountSchema,
        'code?': type('string | null').describe('User defined item code'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null').describe('A short description of the item'),
        'expense_account?': LinkedLedgerAccountSchema,
        'id?': type('string').describe('The ID of the item.'),
        'income_account?': LinkedLedgerAccountSchema,
        'inventory_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
        'name?': type('string | null').describe('Item name'),
        'purchase_details?': type({
          'tax_inclusive?': TaxInclusiveSchema,
          'tax_rate?': LinkedTaxRateSchema,
          'unit_of_measure?': UnitOfMeasureSchema,
          'unit_price?': UnitPriceSchema,
        }),
        'purchased?': type('boolean | null').describe(
          'Item is available for purchase transactions',
        ),
        'quantity?': QuantitySchema,
        'row_version?': RowVersionSchema,
        'sales_details?': type({
          'tax_inclusive?': TaxInclusiveSchema,
          'tax_rate?': LinkedTaxRateSchema,
          'unit_of_measure?': UnitOfMeasureSchema,
          'unit_price?': UnitPriceSchema,
        }),
        'sold?': type('boolean | null').describe('Item will be available on sales transactions'),
        'taxable?': type('boolean | null').describe(
          'If true, transactions for this item are taxable',
        ),
        'tracked?': type('boolean | null').describe('Item is inventoried'),
        'type?': type("'inventory' | 'service' | 'other' | null").describe('Item type'),
        'unit_price?': UnitPriceSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateInvoiceItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItemsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetInvoiceItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoiceItemsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoiceItemsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'active?': ActiveSchema,
        'asset_account?': LinkedLedgerAccountSchema,
        'code?': type('string | null').describe('User defined item code'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null').describe('A short description of the item'),
        'expense_account?': LinkedLedgerAccountSchema,
        'income_account?': LinkedLedgerAccountSchema,
        'inventory_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
        'name?': type('string | null').describe('Item name'),
        'purchase_details?': type({
          'tax_inclusive?': TaxInclusiveSchema,
          'tax_rate?': LinkedTaxRateSchema,
          'unit_of_measure?': UnitOfMeasureSchema,
          'unit_price?': UnitPriceSchema,
        }),
        'purchased?': type('boolean | null').describe(
          'Item is available for purchase transactions',
        ),
        'quantity?': QuantitySchema,
        'row_version?': RowVersionSchema,
        'sales_details?': type({
          'tax_inclusive?': TaxInclusiveSchema,
          'tax_rate?': LinkedTaxRateSchema,
          'unit_of_measure?': UnitOfMeasureSchema,
          'unit_price?': UnitPriceSchema,
        }),
        'sold?': type('boolean | null').describe('Item will be available on sales transactions'),
        'taxable?': type('boolean | null').describe(
          'If true, transactions for this item are taxable',
        ),
        'tracked?': type('boolean | null').describe('Item is inventoried'),
        'type?': type("'inventory' | 'service' | 'other' | null").describe('Item type'),
        'unit_price?': UnitPriceSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateInvoiceItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoices: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'sort?': InvoicesSortSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoices: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'balance?': type('number | null').describe('Balance of invoice due.'),
        'billing_address?': AddressSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'customer_memo?': type('string | null').describe('Customer memo'),
        'deposit?': type('number | null').describe('Amount of deposit made to this invoice.'),
        'discount_amount?': type('number | null').describe(
          'Discount amount applied to this invoice.',
        ),
        'discount_percentage?': type('number | null').describe(
          'Discount percentage applied to this invoice.',
        ),
        'downstream_id?': DownstreamIdSchema,
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
          ),
        'id?': IdSchema,
        'invoice_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Date invoice was issued - YYYY-MM-DD.'),
        'invoice_sent?': type('boolean').describe('Invoice sent to contact/customer.'),
        'line_items?': type(InvoiceLineItemSchema).array(),
        'number?': type('string | null').describe('Invoice number.'),
        'po_number?': type('string | null').describe(
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        ),
        'reference?': type('string | null').describe('Optional invoice reference.'),
        'row_version?': RowVersionSchema,
        'shipping_address?': AddressSchema,
        'source_document_url?': type('string | null').describe(
          "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
        ),
        'status?': type(
          "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
        ).describe('Invoice status'),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'template_id?': type('string | null').describe('Optional invoice template'),
        'terms?': type('string | null').describe('Terms of payment.'),
        'total?': type('number | null').describe('Total amount of invoice, including tax.'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
        'type?': type(
          "'standard' | 'credit' | 'service' | 'product' | 'supplier' | 'other' | null",
        ).describe('Invoice type'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoicesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetInvoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoicesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoicesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'balance?': type('number | null').describe('Balance of invoice due.'),
        'billing_address?': AddressSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'customer_memo?': type('string | null').describe('Customer memo'),
        'deposit?': type('number | null').describe('Amount of deposit made to this invoice.'),
        'discount_amount?': type('number | null').describe(
          'Discount amount applied to this invoice.',
        ),
        'discount_percentage?': type('number | null').describe(
          'Discount percentage applied to this invoice.',
        ),
        'downstream_id?': DownstreamIdSchema,
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
          ),
        'invoice_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Date invoice was issued - YYYY-MM-DD.'),
        'invoice_sent?': type('boolean').describe('Invoice sent to contact/customer.'),
        'line_items?': type(InvoiceLineItemSchema).array(),
        'number?': type('string | null').describe('Invoice number.'),
        'po_number?': type('string | null').describe(
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        ),
        'reference?': type('string | null').describe('Optional invoice reference.'),
        'row_version?': RowVersionSchema,
        'shipping_address?': AddressSchema,
        'source_document_url?': type('string | null').describe(
          "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
        ),
        'status?': type(
          "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
        ).describe('Invoice status'),
        'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
        'tax_code?': type('string | null').describe(
          'Applicable tax id/code override if tax is not supplied on a line item basis.',
        ),
        'tax_inclusive?': TaxInclusiveSchema,
        'template_id?': type('string | null').describe('Optional invoice template'),
        'terms?': type('string | null').describe('Terms of payment.'),
        'total?': type('number | null').describe('Total amount of invoice, including tax.'),
        'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
        'type?': type(
          "'standard' | 'credit' | 'service' | 'product' | 'supplier' | 'other' | null",
        ).describe('Invoice type'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateInvoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntries: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetJournalEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingJournalEntries: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'id?': IdSchema,
        'journal_symbol?': type('string | null').describe(
          'Journal symbol of the entry. For example IND for indirect costs',
        ),
        'line_items?': type(type(JournalEntryLineItemSchema).array())
          .and(type('unknown[] >= 2'))
          .describe('Requires a minimum of 2 line items that sum to 0'),
        'memo?': type('string | null').describe('Reference for the journal entry.'),
        'posted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
        ),
        'row_version?': RowVersionSchema,
        'title?': type('string | null').describe('Journal entry title'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntriesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetJournalEntryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingJournalEntriesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingJournalEntriesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'journal_symbol?': type('string | null').describe(
          'Journal symbol of the entry. For example IND for indirect costs',
        ),
        'line_items?': type(type(JournalEntryLineItemSchema).array())
          .and(type('unknown[] >= 2'))
          .describe('Requires a minimum of 2 line items that sum to 0'),
        'memo?': type('string | null').describe('Reference for the journal entry.'),
        'posted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
        ),
        'row_version?': RowVersionSchema,
        'title?': type('string | null').describe('Journal entry title'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateJournalEntryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccounts: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetLedgerAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingLedgerAccounts: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'active?': type('boolean | null').describe('Whether the account is active or not.'),
        'bank_account?': BankAccountSchema,
        'categories?': type(
          type({ 'id?': 'string', 'name?': type('string').describe('The name of the category.') }),
        )
          .array()
          .describe('The categories of the account.'),
        'classification?': type(
          "'asset' | 'equity' | 'expense' | 'liability' | 'revenue' | 'income' | 'other_income' | 'other_expense' | 'costs_of_sales' | null",
        ).describe('The classification of account.'),
        'code?': type('string | null').describe('The code assigned to the account.'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'current_balance?': type('number | null').describe('The current balance of the account.'),
        'description?': type('string | null').describe('The description of the account.'),
        'display_id?': type('string').describe(
          'The human readable display ID used when displaying the account',
        ),
        'fully_qualified_name?': type('string | null').describe(
          'The fully qualified name of the account.',
        ),
        'header?': type('boolean | null').describe('Whether the account is a header or not.'),
        'id?': IdSchema,
        'last_reconciliation_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'Reconciliation Date means the last calendar day of each Reconciliation Period.',
          ),
        'level?': 'number | null',
        'name?': type('string | null').describe('The name of the account.'),
        'nominal_code?': type('string | null').describe('The nominal code of the ledger account.'),
        'opening_balance?': type('number | null').describe('The opening balance of the account.'),
        'parent_account?': type({
          'display_id?': type('string').describe(
            'The human readable display ID used when displaying the parent account',
          ),
          'id?': type('string').describe('The ID of the parent account.'),
          'name?': type('string').describe('The name of the parent account.'),
        }),
        'row_version?': RowVersionSchema,
        'status?': type("'active' | 'inactive' | 'archived' | null").describe(
          'The status of the account.',
        ),
        'sub_account?': type('boolean | null').describe(
          'Whether the account is a sub account or not.',
        ),
        'sub_accounts?': type(
          type({
            'account_sub_name?': type('string').describe('The name of the sub account.'),
            'id?': type('string').describe('The ID of the sub account.'),
          }),
        )
          .array()
          .describe('The sub accounts of the account.'),
        'sub_type?': type('string | null').describe('The sub type of account.'),
        'tax_rate?': LinkedTaxRateSchema,
        'tax_type?': type('string | null').describe('The tax type of the account.'),
        'type?': type
          .enumerated(
            'accounts_receivable',
            'revenue',
            'sales',
            'other_income',
            'bank',
            'current_asset',
            'fixed_asset',
            'non_current_asset',
            'other_asset',
            'balancesheet',
            'equity',
            'expense',
            'other_expense',
            'costs_of_sales',
            'accounts_payable',
            'credit_card',
            'current_liability',
            'non_current_liability',
            'other_liability',
          )
          .describe('The type of account.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccountsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetLedgerAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingLedgerAccountsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingLedgerAccountsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'active?': type('boolean | null').describe('Whether the account is active or not.'),
        'bank_account?': BankAccountSchema,
        'categories?': type(
          type({ 'id?': 'string', 'name?': type('string').describe('The name of the category.') }),
        )
          .array()
          .describe('The categories of the account.'),
        'classification?': type(
          "'asset' | 'equity' | 'expense' | 'liability' | 'revenue' | 'income' | 'other_income' | 'other_expense' | 'costs_of_sales' | null",
        ).describe('The classification of account.'),
        'code?': type('string | null').describe('The code assigned to the account.'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'current_balance?': type('number | null').describe('The current balance of the account.'),
        'description?': type('string | null').describe('The description of the account.'),
        'display_id?': type('string').describe(
          'The human readable display ID used when displaying the account',
        ),
        'fully_qualified_name?': type('string | null').describe(
          'The fully qualified name of the account.',
        ),
        'header?': type('boolean | null').describe('Whether the account is a header or not.'),
        'last_reconciliation_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'Reconciliation Date means the last calendar day of each Reconciliation Period.',
          ),
        'level?': 'number | null',
        'name?': type('string | null').describe('The name of the account.'),
        'nominal_code?': type('string | null').describe('The nominal code of the ledger account.'),
        'opening_balance?': type('number | null').describe('The opening balance of the account.'),
        'parent_account?': type({
          'display_id?': type('string').describe(
            'The human readable display ID used when displaying the parent account',
          ),
          'id?': type('string').describe('The ID of the parent account.'),
          'name?': type('string').describe('The name of the parent account.'),
        }),
        'row_version?': RowVersionSchema,
        'status?': type("'active' | 'inactive' | 'archived' | null").describe(
          'The status of the account.',
        ),
        'sub_account?': type('boolean | null').describe(
          'Whether the account is a sub account or not.',
        ),
        'sub_accounts?': type(
          type({
            'account_sub_name?': type('string').describe('The name of the sub account.'),
            'id?': type('string').describe('The ID of the sub account.'),
          }),
        )
          .array()
          .describe('The sub accounts of the account.'),
        'sub_type?': type('string | null').describe('The sub type of account.'),
        'tax_rate?': LinkedTaxRateSchema,
        'tax_type?': type('string | null').describe('The tax type of the account.'),
        'type?': type
          .enumerated(
            'accounts_receivable',
            'revenue',
            'sales',
            'other_income',
            'bank',
            'current_asset',
            'fixed_asset',
            'non_current_asset',
            'other_asset',
            'balancesheet',
            'equity',
            'expense',
            'other_expense',
            'costs_of_sales',
            'accounts_payable',
            'credit_card',
            'current_liability',
            'non_current_liability',
            'other_liability',
          )
          .describe('The type of account.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateLedgerAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPayments: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingPayments: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'accounts_receivable_account_id?': type('string | null').describe(
          'Unique identifier for the account to allocate payment to.',
        ),
        'accounts_receivable_account_type?': type('string | null').describe(
          'Type of accounts receivable account.',
        ),
        'allocations?': type(
          type({
            'amount?': type('number | null').describe(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            'code?': 'string',
            'id?': type('string').describe(
              'Unique identifier of entity this payment should be attributed to.',
            ),
            'type?': type(
              "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
            ).describe('Type of entity this payment should be attributed to.'),
          }),
        ).array(),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'display_id?': type('string | null').describe('Payment id to be displayed.'),
        'downstream_id?': DownstreamIdSchema,
        id: type('string').describe('Unique identifier representing the entity'),
        'note?': type('string | null').describe('Optional note to be associated with the payment.'),
        'payment_method?': type('string | null').describe('Payment method name'),
        'payment_method_id?': type('string | null').describe(
          'Unique identifier for the payment method.',
        ),
        'payment_method_reference?': type('string | null').describe(
          'Optional reference message returned by payment method on processing',
        ),
        'reconciled?': type('boolean').describe('Payment has been reconciled'),
        'reference?': type('string | null').describe(
          'Optional payment reference message ie: Debit remittance detail.',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'authorised' | 'paid' | 'voided' | 'deleted'").describe(
          'Status of payment',
        ),
        'supplier?': LinkedSupplierSchema,
        total_amount: type('number').describe('Amount of payment'),
        transaction_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
        'type?': type(
          "'accounts_receivable' | 'accounts_payable' | 'accounts_receivable_credit' | 'accounts_payable_credit' | 'accounts_receivable_overpayment' | 'accounts_payable_overpayment' | 'accounts_receivable_prepayment' | 'accounts_payable_prepayment'",
        ).describe('Type of payment'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPaymentsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetPaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingPaymentsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeletePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingPaymentsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'accounts_receivable_account_id?': type('string | null').describe(
          'Unique identifier for the account to allocate payment to.',
        ),
        'accounts_receivable_account_type?': type('string | null').describe(
          'Type of accounts receivable account.',
        ),
        'allocations?': type(
          type({
            'amount?': type('number | null').describe(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            'code?': 'string',
            'id?': type('string').describe(
              'Unique identifier of entity this payment should be attributed to.',
            ),
            'type?': type(
              "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
            ).describe('Type of entity this payment should be attributed to.'),
          }),
        ).array(),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'currency_rate?': CurrencyRateSchema,
        'customer?': LinkedCustomerSchema,
        'display_id?': type('string | null').describe('Payment id to be displayed.'),
        'downstream_id?': DownstreamIdSchema,
        'note?': type('string | null').describe('Optional note to be associated with the payment.'),
        'payment_method?': type('string | null').describe('Payment method name'),
        'payment_method_id?': type('string | null').describe(
          'Unique identifier for the payment method.',
        ),
        'payment_method_reference?': type('string | null').describe(
          'Optional reference message returned by payment method on processing',
        ),
        'reconciled?': type('boolean').describe('Payment has been reconciled'),
        'reference?': type('string | null').describe(
          'Optional payment reference message ie: Debit remittance detail.',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'authorised' | 'paid' | 'voided' | 'deleted'").describe(
          'Status of payment',
        ),
        'supplier?': LinkedSupplierSchema,
        total_amount: type('number').describe('Amount of payment'),
        transaction_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
        'type?': type(
          "'accounts_receivable' | 'accounts_payable' | 'accounts_receivable_credit' | 'accounts_payable_credit' | 'accounts_receivable_overpayment' | 'accounts_payable_overpayment' | 'accounts_receivable_prepayment' | 'accounts_payable_prepayment'",
        ).describe('Type of payment'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdatePaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingProfitAndLoss: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'filter?': ProfitAndLossFilterSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetProfitAndLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': SuppliersFilterSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetSuppliersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingSuppliers: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': type(BankAccountSchema).array(),
        'company_name?': CompanyNameSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'display_id?': type('string | null').describe('Display ID'),
        'display_name?': type('string | null').describe('Display name'),
        'downstream_id?': DownstreamIdSchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        id: IdSchema,
        'individual?': type('boolean | null').describe(
          'Is this an individual or business supplier',
        ),
        'last_name?': LastNameSchema,
        'middle_name?': MiddleNameSchema,
        'notes?': type('string | null').describe('Some notes about this supplier'),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Supplier status'),
        'suffix?': SuffixSchema,
        'tax_number?': TaxNumberSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(CreateSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetSupplierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingSuppliersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingSuppliersId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'account?': LinkedLedgerAccountSchema,
        'addresses?': type(AddressSchema).array(),
        'bank_accounts?': type(BankAccountSchema).array(),
        'company_name?': CompanyNameSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'display_id?': type('string | null').describe('Display ID'),
        'display_name?': type('string | null').describe('Display name'),
        'downstream_id?': DownstreamIdSchema,
        'emails?': type(EmailSchema).array(),
        'first_name?': FirstNameSchema,
        'individual?': type('boolean | null').describe(
          'Is this an individual or business supplier',
        ),
        'last_name?': LastNameSchema,
        'middle_name?': MiddleNameSchema,
        'notes?': type('string | null').describe('Some notes about this supplier'),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'row_version?': RowVersionSchema,
        'status?': type(
          "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
        ).describe('Supplier status'),
        'suffix?': SuffixSchema,
        'tax_number?': TaxNumberSchema,
        'tax_rate?': LinkedTaxRateSchema,
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
      }),
    )
    .output(UpdateSupplierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRates: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': TaxRatesFilterSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetTaxRatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingTaxRates: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'code?': type('string | null').describe('Tax code assigned to identify this tax rate.'),
        'components?': type(
          type(
            type({
              'compound?': 'boolean | null',
              'id?': 'string | null',
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'rate?': 'number | null',
            }),
          ).array(),
        ).or('null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null').describe('Description of tax rate'),
        'effective_tax_rate?': type('number | null').describe('Effective tax rate'),
        'id?': type('string | null').describe('ID assigned to identify this tax rate.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name assigned to identify this tax rate.'),
        'original_tax_rate_id?': type('string | null').describe(
          'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
        ),
        'report_tax_type?': type('string | null').describe(
          'Report Tax type to aggregate tax collected or paid for reporting purposes',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'active' | 'inactive' | 'archived' | null").describe('Tax rate status'),
        'tax_payable_account_id?': type('string | null').describe(
          'Unique identifier for the account for tax collected.',
        ),
        'tax_remitted_account_id?': type('string | null').describe(
          'Unique identifier for the account for tax remitted.',
        ),
        'total_tax_rate?': type('number | null').describe(
          'Not compounded sum of the components of a tax rate',
        ),
        'type?': type('string | null').describe(
          'Tax type used to indicate the source of tax collected or paid',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRatesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetTaxRateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingTaxRatesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingTaxRatesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'code?': type('string | null').describe('Tax code assigned to identify this tax rate.'),
        'components?': type(
          type(
            type({
              'compound?': 'boolean | null',
              'id?': 'string | null',
              'name?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'rate?': 'number | null',
            }),
          ).array(),
        ).or('null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null').describe('Description of tax rate'),
        'effective_tax_rate?': type('number | null').describe('Effective tax rate'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name assigned to identify this tax rate.'),
        'original_tax_rate_id?': type('string | null').describe(
          'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
        ),
        'report_tax_type?': type('string | null').describe(
          'Report Tax type to aggregate tax collected or paid for reporting purposes',
        ),
        'row_version?': RowVersionSchema,
        'status?': type("'active' | 'inactive' | 'archived' | null").describe('Tax rate status'),
        'tax_payable_account_id?': type('string | null').describe(
          'Unique identifier for the account for tax collected.',
        ),
        'tax_remitted_account_id?': type('string | null').describe(
          'Unique identifier for the account for tax remitted.',
        ),
        'total_tax_rate?': type('number | null').describe(
          'Not compounded sum of the components of a tax rate',
        ),
        'type?': type('string | null').describe(
          'Tax type used to indicate the source of tax collected or paid',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateTaxRateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
