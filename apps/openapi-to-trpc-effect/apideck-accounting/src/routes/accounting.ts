import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          filter: Schema.optionalKey(BalanceSheetFilterSchema),
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBalanceSheetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.optionalKey(BillsSortSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBillsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingBills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Balance of bill due.',
              jsonSchemaExamples: [27500],
            }),
          ),
          bill_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Date bill was issued - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          bill_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10001'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          deposit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Amount of deposit made to this bill.',
              jsonSchemaExamples: [0],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          ledger_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          line_items: Schema.optionalKey(Schema.Array(BillLineItemSchema)),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Some notes about this bill.'],
            }),
          ),
          paid_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
              jsonSchemaExamples: ['90000117'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional bill reference.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          supplier: Schema.optionalKey(LinkedSupplierSchema),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Terms of payment.',
              jsonSchemaExamples: ['Net 30 days'],
            }),
          ),
          total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total amount of bill, including tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this bill.',
              jsonSchemaExamples: [2500],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingBillsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBillResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingBillsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteBillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingBillsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Balance of bill due.',
              jsonSchemaExamples: [27500],
            }),
          ),
          bill_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'Date bill was issued - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          bill_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10001'] }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          deposit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Amount of deposit made to this bill.',
              jsonSchemaExamples: [0],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          ledger_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          line_items: Schema.optionalKey(Schema.Array(BillLineItemSchema)),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['Some notes about this bill.'],
            }),
          ),
          paid_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
              jsonSchemaExamples: ['90000117'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional bill reference.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          supplier: Schema.optionalKey(LinkedSupplierSchema),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Terms of payment.',
              jsonSchemaExamples: ['Net 30 days'],
            }),
          ),
          total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total amount of bill, including tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this bill.',
              jsonSchemaExamples: [2500],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBillResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCompanyInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCompanyInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCreditNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCreditNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          allocations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                    jsonSchemaExamples: [49.99],
                  }),
                ),
                code: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of entity this payment should be attributed to.',
                    jsonSchemaExamples: ['123456'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]).annotate({
                    description: 'Type of entity this payment should be attributed to.',
                  }),
                ),
              }),
            ),
          ),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The balance reflecting any payments made against the transaction.',
              jsonSchemaExamples: [27500],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          date_issued: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          date_paid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          id: Schema.String.annotate({
            description: 'Unique identifier representing the entity',
            jsonSchemaExamples: ['123456'],
            readOnly: true,
          }),
          line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional note to be associated with the credit note.',
              jsonSchemaExamples: ['Some notes about this credit note'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Credit note number.',
              jsonSchemaExamples: ['OIT00546'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional reference message ie: Debit remittance detail.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          remaining_credit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Indicates the total credit amount still available to apply towards the payment.',
              jsonSchemaExamples: [27500],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'authorised', 'paid', 'voided', 'deleted']).annotate({
              description: 'Status of credit notes',
              jsonSchemaExamples: ['authorised'],
            }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional terms to be associated with the credit note.',
              jsonSchemaExamples: ['Some terms about this credit note'],
            }),
          ),
          total_amount: Schema.Number.annotate({
            description: 'Amount of transaction',
            jsonSchemaExamples: [49.99],
          }),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this invoice.',
              jsonSchemaExamples: [2500],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['accounts_receivable_credit', 'accounts_payable_credit']).annotate({
              description: 'Type of payment',
              jsonSchemaExamples: ['accounts_receivable_credit'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCreditNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCreditNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCreditNoteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCreditNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCreditNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCreditNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          allocations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                    jsonSchemaExamples: [49.99],
                  }),
                ),
                code: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of entity this payment should be attributed to.',
                    jsonSchemaExamples: ['123456'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]).annotate({
                    description: 'Type of entity this payment should be attributed to.',
                  }),
                ),
              }),
            ),
          ),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The balance reflecting any payments made against the transaction.',
              jsonSchemaExamples: [27500],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          date_issued: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          date_paid: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
              jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
            }),
          ),
          line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional note to be associated with the credit note.',
              jsonSchemaExamples: ['Some notes about this credit note'],
            }),
          ),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Credit note number.',
              jsonSchemaExamples: ['OIT00546'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional reference message ie: Debit remittance detail.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          remaining_credit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Indicates the total credit amount still available to apply towards the payment.',
              jsonSchemaExamples: [27500],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'authorised', 'paid', 'voided', 'deleted']).annotate({
              description: 'Status of credit notes',
              jsonSchemaExamples: ['authorised'],
            }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional terms to be associated with the credit note.',
              jsonSchemaExamples: ['Some terms about this credit note'],
            }),
          ),
          total_amount: Schema.Number.annotate({
            description: 'Amount of transaction',
            jsonSchemaExamples: [49.99],
          }),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this invoice.',
              jsonSchemaExamples: [2500],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['accounts_receivable_credit', 'accounts_payable_credit']).annotate({
              description: 'Type of payment',
              jsonSchemaExamples: ['accounts_receivable_credit'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCreditNoteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(CustomersFilterSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display ID',
              jsonSchemaExamples: ['EMP00101'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name',
              jsonSchemaExamples: ['Windsurf Shop'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          id: IdSchema,
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Is this an individual or business customer',
              jsonSchemaExamples: [true],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Some notes about this customer',
              jsonSchemaExamples: ['Some notes about this customer'],
            }),
          ),
          parent: Schema.optionalKey(LinkedParentCustomerSchema),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          project: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, indicates this is a Project.',
              jsonSchemaExamples: [false],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'active',
                'inactive',
                'archived',
                'gdpr-erasure-request',
                'unknown',
              ]),
            ).annotate({ description: 'Customer status', jsonSchemaExamples: ['active'] }),
          ),
          suffix: Schema.optionalKey(SuffixSchema),
          tax_number: Schema.optionalKey(TaxNumberSchema),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingCustomersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display ID',
              jsonSchemaExamples: ['EMP00101'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name',
              jsonSchemaExamples: ['Windsurf Shop'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Is this an individual or business customer',
              jsonSchemaExamples: [true],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Some notes about this customer',
              jsonSchemaExamples: ['Some notes about this customer'],
            }),
          ),
          parent: Schema.optionalKey(LinkedParentCustomerSchema),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          project: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, indicates this is a Project.',
              jsonSchemaExamples: [false],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'active',
                'inactive',
                'archived',
                'gdpr-erasure-request',
                'unknown',
              ]),
            ).annotate({ description: 'Customer status', jsonSchemaExamples: ['active'] }),
          ),
          suffix: Schema.optionalKey(SuffixSchema),
          tax_number: Schema.optionalKey(TaxNumberSchema),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(InvoiceItemsFilterSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvoiceItemsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoiceItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(ActiveSchema),
          asset_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'User defined item code',
              jsonSchemaExamples: ['120-C'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A short description of the item',
              jsonSchemaExamples: [
                'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
              ],
            }),
          ),
          expense_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the item.',
              jsonSchemaExamples: ['123456'],
              readOnly: true,
            }),
          ),
          income_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          inventory_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Item name',
              jsonSchemaExamples: ['Model Y'],
            }),
          ),
          purchase_details: Schema.optionalKey(
            Schema.Struct({
              tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
              tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
              unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
              unit_price: Schema.optionalKey(UnitPriceSchema),
            }),
          ),
          purchased: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item is available for purchase transactions',
              jsonSchemaExamples: [true],
            }),
          ),
          quantity: Schema.optionalKey(QuantitySchema),
          row_version: Schema.optionalKey(RowVersionSchema),
          sales_details: Schema.optionalKey(
            Schema.Struct({
              tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
              tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
              unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
              unit_price: Schema.optionalKey(UnitPriceSchema),
            }),
          ),
          sold: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item will be available on sales transactions',
              jsonSchemaExamples: [true],
            }),
          ),
          taxable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, transactions for this item are taxable',
              jsonSchemaExamples: [true],
            }),
          ),
          tracked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item is inventoried',
              jsonSchemaExamples: [true],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['inventory', 'service', 'other'])).annotate({
              description: 'Item type',
              jsonSchemaExamples: ['inventory'],
            }),
          ),
          unit_price: Schema.optionalKey(UnitPriceSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInvoiceItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoiceItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvoiceItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoiceItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTaxRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoiceItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(ActiveSchema),
          asset_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'User defined item code',
              jsonSchemaExamples: ['120-C'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A short description of the item',
              jsonSchemaExamples: [
                'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
              ],
            }),
          ),
          expense_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          income_account: Schema.optionalKey(LinkedLedgerAccountSchema),
          inventory_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-10-30'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Item name',
              jsonSchemaExamples: ['Model Y'],
            }),
          ),
          purchase_details: Schema.optionalKey(
            Schema.Struct({
              tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
              tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
              unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
              unit_price: Schema.optionalKey(UnitPriceSchema),
            }),
          ),
          purchased: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item is available for purchase transactions',
              jsonSchemaExamples: [true],
            }),
          ),
          quantity: Schema.optionalKey(QuantitySchema),
          row_version: Schema.optionalKey(RowVersionSchema),
          sales_details: Schema.optionalKey(
            Schema.Struct({
              tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
              tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
              unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
              unit_price: Schema.optionalKey(UnitPriceSchema),
            }),
          ),
          sold: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item will be available on sales transactions',
              jsonSchemaExamples: [true],
            }),
          ),
          taxable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, transactions for this item are taxable',
              jsonSchemaExamples: [true],
            }),
          ),
          tracked: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Item is inventoried',
              jsonSchemaExamples: [true],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['inventory', 'service', 'other'])).annotate({
              description: 'Item type',
              jsonSchemaExamples: ['inventory'],
            }),
          ),
          unit_price: Schema.optionalKey(UnitPriceSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInvoiceItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          sort: Schema.optionalKey(InvoicesSortSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvoicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Balance of invoice due.',
              jsonSchemaExamples: [27500],
            }),
          ),
          billing_address: Schema.optionalKey(AddressSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          customer_memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Customer memo',
              jsonSchemaExamples: ['Thank you for your business and have a great day!'],
            }),
          ),
          deposit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Amount of deposit made to this invoice.',
              jsonSchemaExamples: [0],
            }),
          ),
          discount_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Discount amount applied to this invoice.',
              jsonSchemaExamples: [25],
            }),
          ),
          discount_percentage: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Discount percentage applied to this invoice.',
              jsonSchemaExamples: [5.5],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          due_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          invoice_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Date invoice was issued - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          invoice_sent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Invoice sent to contact/customer.',
              jsonSchemaExamples: [true],
            }),
          ),
          line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Invoice number.',
              jsonSchemaExamples: ['OIT00546'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
              jsonSchemaExamples: ['90000117'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional invoice reference.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          shipping_address: Schema.optionalKey(AddressSchema),
          source_document_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
              jsonSchemaExamples: ['https://www.invoicesolution.com/invoice/123456'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          template_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional invoice template',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Terms of payment.',
              jsonSchemaExamples: ['Net 30 days'],
            }),
          ),
          total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total amount of invoice, including tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this invoice.',
              jsonSchemaExamples: [2500],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['standard', 'credit', 'service', 'product', 'supplier', 'other']),
            ).annotate({ description: 'Invoice type', jsonSchemaExamples: ['service'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInvoiceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingInvoicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Balance of invoice due.',
              jsonSchemaExamples: [27500],
            }),
          ),
          billing_address: Schema.optionalKey(AddressSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          customer_memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Customer memo',
              jsonSchemaExamples: ['Thank you for your business and have a great day!'],
            }),
          ),
          deposit: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Amount of deposit made to this invoice.',
              jsonSchemaExamples: [0],
            }),
          ),
          discount_amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Discount amount applied to this invoice.',
              jsonSchemaExamples: [25],
            }),
          ),
          discount_percentage: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Discount percentage applied to this invoice.',
              jsonSchemaExamples: [5.5],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          due_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          invoice_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Date invoice was issued - YYYY-MM-DD.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          invoice_sent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Invoice sent to contact/customer.',
              jsonSchemaExamples: [true],
            }),
          ),
          line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
          number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Invoice number.',
              jsonSchemaExamples: ['OIT00546'],
            }),
          ),
          po_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
              jsonSchemaExamples: ['90000117'],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional invoice reference.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          shipping_address: Schema.optionalKey(AddressSchema),
          source_document_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
              jsonSchemaExamples: ['https://www.invoicesolution.com/invoice/123456'],
            }),
          ),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'draft',
                'submitted',
                'authorised',
                'partially_paid',
                'paid',
                'void',
                'credit',
                'deleted',
              ]),
            ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
          ),
          sub_total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Sub-total amount, normally before tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          tax_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Applicable tax id/code override if tax is not supplied on a line item basis.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
          template_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional invoice template',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          terms: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Terms of payment.',
              jsonSchemaExamples: ['Net 30 days'],
            }),
          ),
          total: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total amount of invoice, including tax.',
              jsonSchemaExamples: [27500],
            }),
          ),
          total_tax: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Total tax amount applied to this invoice.',
              jsonSchemaExamples: [2500],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['standard', 'credit', 'service', 'product', 'supplier', 'other']),
            ).annotate({ description: 'Invoice type', jsonSchemaExamples: ['service'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetJournalEntriesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingJournalEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          id: Schema.optionalKey(IdSchema),
          journal_symbol: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Journal symbol of the entry. For example IND for indirect costs',
              jsonSchemaExamples: ['IND'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(JournalEntryLineItemSchema)
              .check(Schema.isMinLength(2))
              .annotate({ description: 'Requires a minimum of 2 line items that sum to 0' }),
          ),
          memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Reference for the journal entry.',
              jsonSchemaExamples: ['Thank you for your business and have a great day!'],
            }),
          ),
          posted_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Journal entry title',
              jsonSchemaExamples: [
                'Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry',
              ],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateJournalEntryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingJournalEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetJournalEntryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingJournalEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteJournalEntryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingJournalEntriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          journal_symbol: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Journal symbol of the entry. For example IND for indirect costs',
              jsonSchemaExamples: ['IND'],
            }),
          ),
          line_items: Schema.optionalKey(
            Schema.Array(JournalEntryLineItemSchema)
              .check(Schema.isMinLength(2))
              .annotate({ description: 'Requires a minimum of 2 line items that sum to 0' }),
          ),
          memo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Reference for the journal entry.',
              jsonSchemaExamples: ['Thank you for your business and have a great day!'],
            }),
          ),
          posted_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
              jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Journal entry title',
              jsonSchemaExamples: [
                'Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry',
              ],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateJournalEntryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLedgerAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingLedgerAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is active or not.',
              jsonSchemaExamples: [true],
            }),
          ),
          bank_account: Schema.optionalKey(BankAccountSchema),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the category.',
                    jsonSchemaExamples: ['Finance Charges Expense'],
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({ description: 'The categories of the account.', readOnly: true }),
          ),
          classification: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'asset',
                'equity',
                'expense',
                'liability',
                'revenue',
                'income',
                'other_income',
                'other_expense',
                'costs_of_sales',
              ]),
            ).annotate({
              description: 'The classification of account.',
              jsonSchemaExamples: ['asset'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The code assigned to the account.',
              jsonSchemaExamples: ['453'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          current_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The current balance of the account.',
              jsonSchemaExamples: [20000],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the account.',
              jsonSchemaExamples: ['Main checking account'],
            }),
          ),
          display_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable display ID used when displaying the account',
              jsonSchemaExamples: ['1-12345'],
            }),
          ),
          fully_qualified_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The fully qualified name of the account.',
              jsonSchemaExamples: ['Asset.Bank.Checking_Account'],
            }),
          ),
          header: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is a header or not.',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(IdSchema),
          last_reconciliation_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'Reconciliation Date means the last calendar day of each Reconciliation Period.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the account.',
              jsonSchemaExamples: ['Bank account'],
            }),
          ),
          nominal_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The nominal code of the ledger account.',
              jsonSchemaExamples: ['N091'],
              jsonSchemaDeprecated: true,
            }),
          ),
          opening_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The opening balance of the account.',
              jsonSchemaExamples: [75000],
            }),
          ),
          parent_account: Schema.optionalKey(
            Schema.Struct({
              display_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The human readable display ID used when displaying the parent account',
                  jsonSchemaExamples: ['1-1100'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the parent account.',
                  jsonSchemaExamples: ['12345'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the parent account.',
                  jsonSchemaExamples: ['Bank Accounts'],
                }),
              ),
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
              description: 'The status of the account.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          sub_account: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is a sub account or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          sub_accounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account_sub_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the sub account.',
                    jsonSchemaExamples: ['Petty Cash'],
                    readOnly: true,
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ID of the sub account.',
                    jsonSchemaExamples: ['12345'],
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({ description: 'The sub accounts of the account.', readOnly: true }),
          ),
          sub_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The sub type of account.',
              jsonSchemaExamples: ['CHECKING_ACCOUNT'],
            }),
          ),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          tax_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The tax type of the account.',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The type of account.', jsonSchemaExamples: ['bank'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLedgerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingLedgerAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLedgerAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingLedgerAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteLedgerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingLedgerAccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          active: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is active or not.',
              jsonSchemaExamples: [true],
            }),
          ),
          bank_account: Schema.optionalKey(BankAccountSchema),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the category.',
                    jsonSchemaExamples: ['Finance Charges Expense'],
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({ description: 'The categories of the account.', readOnly: true }),
          ),
          classification: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'asset',
                'equity',
                'expense',
                'liability',
                'revenue',
                'income',
                'other_income',
                'other_expense',
                'costs_of_sales',
              ]),
            ).annotate({
              description: 'The classification of account.',
              jsonSchemaExamples: ['asset'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The code assigned to the account.',
              jsonSchemaExamples: ['453'],
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          current_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The current balance of the account.',
              jsonSchemaExamples: [20000],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The description of the account.',
              jsonSchemaExamples: ['Main checking account'],
            }),
          ),
          display_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The human readable display ID used when displaying the account',
              jsonSchemaExamples: ['1-12345'],
            }),
          ),
          fully_qualified_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The fully qualified name of the account.',
              jsonSchemaExamples: ['Asset.Bank.Checking_Account'],
            }),
          ),
          header: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is a header or not.',
              jsonSchemaExamples: [true],
            }),
          ),
          last_reconciliation_date: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'Reconciliation Date means the last calendar day of each Reconciliation Period.',
              jsonSchemaExamples: ['2020-09-30'],
            }),
          ),
          level: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the account.',
              jsonSchemaExamples: ['Bank account'],
            }),
          ),
          nominal_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The nominal code of the ledger account.',
              jsonSchemaExamples: ['N091'],
              jsonSchemaDeprecated: true,
            }),
          ),
          opening_balance: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The opening balance of the account.',
              jsonSchemaExamples: [75000],
            }),
          ),
          parent_account: Schema.optionalKey(
            Schema.Struct({
              display_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The human readable display ID used when displaying the parent account',
                  jsonSchemaExamples: ['1-1100'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the parent account.',
                  jsonSchemaExamples: ['12345'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the parent account.',
                  jsonSchemaExamples: ['Bank Accounts'],
                }),
              ),
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
              description: 'The status of the account.',
              jsonSchemaExamples: ['active'],
            }),
          ),
          sub_account: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether the account is a sub account or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          sub_accounts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                account_sub_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the sub account.',
                    jsonSchemaExamples: ['Petty Cash'],
                    readOnly: true,
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The ID of the sub account.',
                    jsonSchemaExamples: ['12345'],
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({ description: 'The sub accounts of the account.', readOnly: true }),
          ),
          sub_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The sub type of account.',
              jsonSchemaExamples: ['CHECKING_ACCOUNT'],
            }),
          ),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          tax_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The tax type of the account.',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'The type of account.', jsonSchemaExamples: ['bank'] }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLedgerAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPaymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          accounts_receivable_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account to allocate payment to.',
              jsonSchemaExamples: ['123456'],
              jsonSchemaDeprecated: true,
            }),
          ),
          accounts_receivable_account_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Type of accounts receivable account.',
              jsonSchemaExamples: ['Account'],
              jsonSchemaDeprecated: true,
            }),
          ),
          allocations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                    jsonSchemaExamples: [49.99],
                  }),
                ),
                code: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of entity this payment should be attributed to.',
                    jsonSchemaExamples: ['123456'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]).annotate({
                    description: 'Type of entity this payment should be attributed to.',
                  }),
                ),
              }),
            ),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Payment id to be displayed.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          id: Schema.String.annotate({
            description: 'Unique identifier representing the entity',
            jsonSchemaExamples: ['123456'],
            readOnly: true,
          }),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional note to be associated with the payment.',
              jsonSchemaExamples: ['Some notes about this payment'],
            }),
          ),
          payment_method: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Payment method name',
              jsonSchemaExamples: ['Credit Card'],
            }),
          ),
          payment_method_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the payment method.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          payment_method_reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional reference message returned by payment method on processing',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          reconciled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Payment has been reconciled',
              jsonSchemaExamples: [true],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional payment reference message ie: Debit remittance detail.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.Literals(['authorised', 'paid', 'voided', 'deleted']).annotate({
              description: 'Status of payment',
              jsonSchemaExamples: ['authorised'],
            }),
          ),
          supplier: Schema.optionalKey(LinkedSupplierSchema),
          total_amount: Schema.Number.annotate({
            description: 'Amount of payment',
            jsonSchemaExamples: [49.99],
          }),
          transaction_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
            jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
          }),
          type: Schema.optionalKey(
            Schema.Literals([
              'accounts_receivable',
              'accounts_payable',
              'accounts_receivable_credit',
              'accounts_payable_credit',
              'accounts_receivable_overpayment',
              'accounts_payable_overpayment',
              'accounts_receivable_prepayment',
              'accounts_payable_prepayment',
            ]).annotate({
              description: 'Type of payment',
              jsonSchemaExamples: ['accounts_receivable'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPaymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          accounts_receivable_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account to allocate payment to.',
              jsonSchemaExamples: ['123456'],
              jsonSchemaDeprecated: true,
            }),
          ),
          accounts_receivable_account_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Type of accounts receivable account.',
              jsonSchemaExamples: ['Account'],
              jsonSchemaDeprecated: true,
            }),
          ),
          allocations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                amount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                    jsonSchemaExamples: [49.99],
                  }),
                ),
                code: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique identifier of entity this payment should be attributed to.',
                    jsonSchemaExamples: ['123456'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.Literals([
                    'invoice',
                    'order',
                    'expense',
                    'credit_memo',
                    'over_payment',
                    'pre_payment',
                  ]).annotate({
                    description: 'Type of entity this payment should be attributed to.',
                  }),
                ),
              }),
            ),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          currency_rate: Schema.optionalKey(CurrencyRateSchema),
          customer: Schema.optionalKey(LinkedCustomerSchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Payment id to be displayed.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          note: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional note to be associated with the payment.',
              jsonSchemaExamples: ['Some notes about this payment'],
            }),
          ),
          payment_method: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Payment method name',
              jsonSchemaExamples: ['Credit Card'],
            }),
          ),
          payment_method_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the payment method.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          payment_method_reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional reference message returned by payment method on processing',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          reconciled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Payment has been reconciled',
              jsonSchemaExamples: [true],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Optional payment reference message ie: Debit remittance detail.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.Literals(['authorised', 'paid', 'voided', 'deleted']).annotate({
              description: 'Status of payment',
              jsonSchemaExamples: ['authorised'],
            }),
          ),
          supplier: Schema.optionalKey(LinkedSupplierSchema),
          total_amount: Schema.Number.annotate({
            description: 'Amount of payment',
            jsonSchemaExamples: [49.99],
          }),
          transaction_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
            jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
          }),
          type: Schema.optionalKey(
            Schema.Literals([
              'accounts_receivable',
              'accounts_payable',
              'accounts_receivable_credit',
              'accounts_payable_credit',
              'accounts_receivable_overpayment',
              'accounts_payable_overpayment',
              'accounts_receivable_prepayment',
              'accounts_payable_prepayment',
            ]).annotate({
              description: 'Type of payment',
              jsonSchemaExamples: ['accounts_receivable'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingProfitAndLoss: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          filter: Schema.optionalKey(ProfitAndLossFilterSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProfitAndLossResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(SuppliersFilterSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSuppliersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingSuppliers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display ID',
              jsonSchemaExamples: ['EMP00101'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name',
              jsonSchemaExamples: ['Windsurf Shop'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          id: IdSchema,
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Is this an individual or business supplier',
              jsonSchemaExamples: [true],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Some notes about this supplier',
              jsonSchemaExamples: ['Some notes about this supplier'],
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'active',
                'inactive',
                'archived',
                'gdpr-erasure-request',
                'unknown',
              ]),
            ).annotate({ description: 'Supplier status', jsonSchemaExamples: ['active'] }),
          ),
          suffix: Schema.optionalKey(SuffixSchema),
          tax_number: Schema.optionalKey(TaxNumberSchema),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateSupplierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingSuppliersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSupplierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingSuppliersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSupplierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingSuppliersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          account: Schema.optionalKey(LinkedLedgerAccountSchema),
          addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
          company_name: Schema.optionalKey(CompanyNameSchema),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          currency: Schema.optionalKey(CurrencySchema),
          display_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display ID',
              jsonSchemaExamples: ['EMP00101'],
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Display name',
              jsonSchemaExamples: ['Windsurf Shop'],
            }),
          ),
          downstream_id: Schema.optionalKey(DownstreamIdSchema),
          emails: Schema.optionalKey(Schema.Array(EmailSchema)),
          first_name: Schema.optionalKey(FirstNameSchema),
          individual: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Is this an individual or business supplier',
              jsonSchemaExamples: [true],
            }),
          ),
          last_name: Schema.optionalKey(LastNameSchema),
          middle_name: Schema.optionalKey(MiddleNameSchema),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Some notes about this supplier',
              jsonSchemaExamples: ['Some notes about this supplier'],
            }),
          ),
          phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals([
                'active',
                'inactive',
                'archived',
                'gdpr-erasure-request',
                'unknown',
              ]),
            ).annotate({ description: 'Supplier status', jsonSchemaExamples: ['active'] }),
          ),
          suffix: Schema.optionalKey(SuffixSchema),
          tax_number: Schema.optionalKey(TaxNumberSchema),
          tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
          title: Schema.optionalKey(TitleSchema),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
          websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSupplierResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          filter: Schema.optionalKey(TaxRatesFilterSchema),
          pass_through: Schema.optionalKey(PassThroughQuerySchema),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTaxRatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountingTaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Tax code assigned to identify this tax rate.',
              jsonSchemaExamples: ['ABN'],
            }),
          ),
          components: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  compound: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: ['GST'] }),
                  ),
                  rate: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
                  ),
                }),
              ),
            ),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Description of tax rate',
              jsonSchemaExamples: ['Reduced rate GST Purchases'],
            }),
          ),
          effective_tax_rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Effective tax rate',
              jsonSchemaExamples: [10],
            }),
          ),
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID assigned to identify this tax rate.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Name assigned to identify this tax rate.',
              jsonSchemaExamples: ['GST on Purchases'],
            }),
          ),
          original_tax_rate_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          report_tax_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Report Tax type to aggregate tax collected or paid for reporting purposes',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
              description: 'Tax rate status',
              jsonSchemaExamples: ['active'],
            }),
          ),
          tax_payable_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account for tax collected.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          tax_remitted_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account for tax remitted.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          total_tax_rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Not compounded sum of the components of a tax rate',
              jsonSchemaExamples: [10],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Tax type used to indicate the source of tax collected or paid',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTaxRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountingTaxRatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTaxRateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountingTaxRatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTaxRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountingTaxRatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          raw: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Tax code assigned to identify this tax rate.',
              jsonSchemaExamples: ['ABN'],
            }),
          ),
          components: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Struct({
                  compound: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
                  ),
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10'] }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ).annotate({ jsonSchemaExamples: ['GST'] }),
                  ),
                  rate: Schema.optionalKey(
                    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
                  ),
                }),
              ),
            ),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema),
          created_by: Schema.optionalKey(CreatedBySchema),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Description of tax rate',
              jsonSchemaExamples: ['Reduced rate GST Purchases'],
            }),
          ),
          effective_tax_rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Effective tax rate',
              jsonSchemaExamples: [10],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'Name assigned to identify this tax rate.',
              jsonSchemaExamples: ['GST on Purchases'],
            }),
          ),
          original_tax_rate_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          report_tax_type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Report Tax type to aggregate tax collected or paid for reporting purposes',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          row_version: Schema.optionalKey(RowVersionSchema),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
              description: 'Tax rate status',
              jsonSchemaExamples: ['active'],
            }),
          ),
          tax_payable_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account for tax collected.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          tax_remitted_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Unique identifier for the account for tax remitted.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          total_tax_rate: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'Not compounded sum of the components of a tax rate',
              jsonSchemaExamples: [10],
            }),
          ),
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Tax type used to indicate the source of tax collected or paid',
              jsonSchemaExamples: ['NONE'],
            }),
          ),
          updated_at: Schema.optionalKey(UpdatedAtSchema),
          updated_by: Schema.optionalKey(UpdatedBySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTaxRateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
