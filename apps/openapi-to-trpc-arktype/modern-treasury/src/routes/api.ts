import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountCapabilitySchema,
  AccountCollectionFlowCreateRequestSchema,
  AccountCollectionFlowSchema,
  AccountDetailSchema,
  AccountingSchema,
  AccountsTypeSchema,
  AddressRequestSchema,
  AsyncResponseSchema,
  BalanceCreateRequestSchema,
  BalanceReportSchema,
  BulkRequestCreateRequestSchema,
  BulkRequestSchema,
  BulkResultSchema,
  CaseSchema,
  ConnectionLegalEntityCreateRequestSchema,
  ConnectionLegalEntitySchema,
  ConnectionSchema,
  ContactDetailCreateRequestSchema,
  ContactDetailSchema,
  CounterpartyCollectAccountResponseSchema,
  CounterpartyCreateRequestSchema,
  CounterpartySchema,
  CurrencySchema,
  DocumentSchema,
  EmbeddableFlowCreateRequestSchema,
  EmbeddableFlowSchema,
  EventSchema,
  ExpectedPaymentCreateRequestSchema,
  ExpectedPaymentSchema,
  ExpectedPaymentTypeSchema,
  ExternalAccountCreateRequestSchema,
  ExternalAccountSchema,
  ExternalAccountTypeSchema,
  ExternalAccountVerificationAttemptSchema,
  ForeignExchangeQuoteCreateRequestSchema,
  ForeignExchangeQuoteSchema,
  HoldSchema,
  IdentificationCreateRequestSchema,
  IdentificationSchema,
  IncomingPaymentDetailCreateRequestSchema,
  IncomingPaymentDetailSchema,
  InternalAccountCreateRequestSchema,
  InternalAccountSchema,
  InvoiceCreateRequestSchema,
  InvoiceLineItemCreateRequestSchema,
  InvoiceLineItemSchema,
  InvoiceSchema,
  LedgerAccountBalanceMonitorCreateRequestSchema,
  LedgerAccountBalanceMonitorSchema,
  LedgerAccountCategoryCreateRequestSchema,
  LedgerAccountCategorySchema,
  LedgerAccountCreateRequestSchema,
  LedgerAccountSchema,
  LedgerAccountSettlementCreateRequestSchema,
  LedgerAccountSettlementSchema,
  LedgerAccountStatementCreateRequestSchema,
  LedgerAccountStatementSchema,
  LedgerCreateRequestSchema,
  LedgerEntryCreateRequestSchema,
  LedgerEntryPartialPostCreateRequestSchema,
  LedgerEntrySchema,
  LedgerSchema,
  LedgerTransactionCreateRequestSchema,
  LedgerTransactionSchema,
  LedgerTransactionVersionSchema,
  LegalEntityAddressCreateRequestSchema,
  LegalEntityAssociationCreateRequestSchema,
  LegalEntityAssociationSchema,
  LegalEntityBankSettingSchema,
  LegalEntityCreateRequestSchema,
  LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema,
  LegalEntitySchema,
  LegalEntityWealthEmploymentDetailSchema,
  LineItemRequestSchema,
  LineItemSchema,
  PaymentActionCreateRequestSchema,
  PaymentActionSchema,
  PaymentFlowCreateRequestSchema,
  PaymentFlowSchema,
  PaymentOrderAsyncCreateRequestSchema,
  PaymentOrderCreateRequestSchema,
  PaymentOrderSchema,
  PaymentOrderSubtypeSchema,
  PaymentOrderTypeSchema,
  PaymentReferenceObjectSchema,
  PingResponseSchema,
  ReconciliationRuleVariableSchema,
  ReturnCreateRequestSchema,
  ReturnSchema,
  ReversalSchema,
  RoutingDetailSchema,
  RoutingNumberLookupRequestSchema,
  StandaloneIdentificationCreateRequestSchema,
  ThirdPartyVerificationSchema,
  TransactionCreateRequestSchema,
  TransactionLineItemCreateRequestSchema,
  TransactionLineItemSchema,
  TransactionSchema,
  VirtualAccountCreateRequestSchema,
  VirtualAccountSchema,
  VirtualAccountSettingCreateRequestSchema,
  VirtualAccountSettingSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAccountCollectionFlows: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'client_token?': 'string',
        'counterparty_id?': 'string.uuid',
        'external_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'status?': 'string',
      }),
    )
    .output(type(AccountCollectionFlowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountCollectionFlows: t.procedure
    .input(AccountCollectionFlowCreateRequestSchema)
    .output(AccountCollectionFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountCollectionFlowsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AccountCollectionFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAccountCollectionFlowsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        status: type("'cancelled'").describe(
          'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
        ),
      }),
    )
    .output(AccountCollectionFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequests: t.procedure
    .input(
      type({
        'action_type?': "'create' | 'update' | 'delete'",
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'resource_type?':
          "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item'",
        'status?': "'pending' | 'processing' | 'completed'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(BulkRequestSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiBulkRequests: t.procedure
    .input(BulkRequestCreateRequestSchema)
    .output(BulkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkRequestsId: t.procedure
    .input(type({ id: 'string' }))
    .output(BulkRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResults: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'entity_id?': 'string.uuid',
        'entity_type?':
          "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item' | 'bulk_error'",
        'per_page?': 'number.integer',
        'request_id?': 'string.uuid',
        'request_type?': "'bulk_request'",
        'status?': "'pending' | 'successful' | 'failed'",
      }),
    )
    .output(type(BulkResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBulkResultsId: t.procedure
    .input(type({ id: 'string' }))
    .output(BulkResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCases: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'status?': "'open' | 'resolved'",
        'subject_id?': 'string.uuid',
        'subject_type?': "'legal_entity'",
      }),
    )
    .output(type(CaseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCasesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntities: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'connection_id?': 'string.uuid',
        'legal_entity_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'status?': "'completed' | 'denied' | 'failed' | 'processing' | 'suspended'",
      }),
    )
    .output(type(ConnectionLegalEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConnectionLegalEntities: t.procedure
    .input(ConnectionLegalEntityCreateRequestSchema)
    .output(ConnectionLegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnectionLegalEntitiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ConnectionLegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConnectionLegalEntitiesId: t.procedure
    .input(
      type({
        id: 'string',
        'status?': type("'processing'").describe('The status of the connection legal entity.'),
      }),
    )
    .output(ConnectionLegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConnections: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'entity?': 'string',
        'per_page?': 'number.integer',
        'vendor_customer_id?': 'string.uuid',
      }),
    )
    .output(type(ConnectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterparties: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'created_at_lower_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_upper_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': 'string.email',
        'external_id?': 'string',
        'legal_entity_id?': 'string.uuid',
        'name?': 'string',
        'per_page?': 'number.integer',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(CounterpartySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterparties: t.procedure
    .input(CounterpartyCreateRequestSchema)
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCounterpartiesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(CounterpartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiCounterpartiesId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiCounterpartiesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'email?': type('string.email').describe('A new email for the counterparty.'),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'legal_entity_id?': type('string.uuid | null').describe('The id of the legal entity.'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
        ),
        'name?': type('string').describe(
          'A new name for the counterparty. Will only update if passed.',
        ),
        'send_remittance_advice?': type('boolean').describe(
          'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
        ),
        'taxpayer_identifier?': type('string').describe('Either a valid SSN or EIN.'),
      }),
    )
    .output(CounterpartySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCounterpartiesIdCollectAccount: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'custom_redirect?': type('string.url').describe(
          'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
        ),
        direction: type("'credit' | 'debit'").describe(
          'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
        ),
        'fields?': type(
          type.enumerated(
            'name',
            'nameOnAccount',
            'taxpayerIdentifier',
            'accountType',
            'accountNumber',
            'ibanNumber',
            'clabeNumber',
            'walletAddress',
            'routingNumber',
            'abaWireRoutingNumber',
            'swiftCode',
            'auBsb',
            'caCpa',
            'cnaps',
            'gbSortCode',
            'inIfsc',
            'myBranchCode',
            'brCodigo',
            'routingNumberType',
            'address',
            'jpZenginCode',
            'seBankgiroClearingCode',
            'nzNationalClearingCode',
            'hkInterbankClearingCode',
            'dkInterbankClearingCode',
            'zaNationalClearingCode',
          ),
        )
          .array()
          .describe(
            'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
          ),
        'send_email?': type('boolean').describe(
          'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
        ),
      }),
    )
    .output(CounterpartyCollectAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'documentable_id?': 'string.uuid',
        'documentable_type?':
          "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction'",
        'per_page?': 'number.integer',
      }),
    )
    .output(type(DocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure.output(DocumentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDocumentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsIdDownload: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiEmbeddableFlows: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'status?': 'string',
        'template?': "'legal_entity_onboarding' | 'account_collection' | 'payment'",
      }),
    )
    .output(type(EmbeddableFlowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEmbeddableFlows: t.procedure
    .input(EmbeddableFlowCreateRequestSchema)
    .output(EmbeddableFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddableFlowsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EmbeddableFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiEmbeddableFlowsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        status: type("'cancelled'").describe(
          'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
        ),
      }),
    )
    .output(EmbeddableFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEvents: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'entity_id?': 'string.uuid',
        'event_name?': 'string',
        'event_time_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event_time_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'per_page?': 'number.integer',
        'resource?': 'string',
      }),
    )
    .output(type(EventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEventsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPayments: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'created_at_lower_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_upper_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'direction?': "'credit' | 'debit'",
        'external_id?': 'string',
        'internal_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'status?': "'archived' | 'partially_reconciled' | 'reconciled' | 'unreconciled'",
        'type?': type.enumerated(
          'ach',
          'au_becs',
          'bacs',
          'book',
          'card',
          'chats',
          'check',
          'cross_border',
          'dk_nets',
          'eft',
          'gb_fps',
          'masav',
          'mx_ccen',
          'neft',
          'nics',
          'nz_becs',
          'pl_elixir',
          'rtp',
          'se_bankgirot',
          'sepa',
          'sg_giro',
          'sic',
          'stablecoin',
          'wire',
          'zengin',
        ),
        'updated_at_lower_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at_upper_bound?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(ExpectedPaymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExpectedPayments: t.procedure
    .input(ExpectedPaymentCreateRequestSchema)
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExpectedPaymentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ExpectedPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExpectedPaymentsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiExpectedPaymentsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'amount_lower_bound?': type('number.integer | null').describe(
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        ),
        'amount_reconciled?': type('number.integer | null').describe(
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        ),
        'amount_reconciled_direction?': type("'credit' | 'debit' | null").describe(
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        ),
        'amount_unreconciled?': type('number.integer | null').describe(
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        ),
        'amount_unreconciled_direction?': type("'credit' | 'debit' | null").describe(
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        ),
        'amount_upper_bound?': type('number.integer | null').describe(
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        ),
        'counterparty_id?': type('string.uuid | null').describe(
          'The ID of the counterparty you expect for this payment.',
        ),
        'currency?': type(
          CurrencySchema.describe(
            'Must conform to ISO 4217. Defaults to the currency of the internal account.',
          ),
        ).or('null'),
        'date_lower_bound?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The earliest date the payment may come in. Format: yyyy-mm-dd'),
        'date_upper_bound?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The latest date the payment may come in. Format: yyyy-mm-dd'),
        'description?': type('string | null').describe('An optional description for internal use.'),
        'direction?': type("'credit' | 'debit' | null").describe(
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        ),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'internal_account_id?': type('string.uuid | null').describe(
          'The ID of the Internal Account for the expected payment.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'reconciliation_filters?': type(type({}))
          .or('null')
          .describe('The reconciliation filters you have for this payment.'),
        'reconciliation_groups?': type(type({}))
          .or('null')
          .describe('The reconciliation groups you have for this payment.'),
        'reconciliation_rule_variables?': type(ReconciliationRuleVariableSchema)
          .array()
          .describe('An array of reconciliation rule variables for this payment.'),
        'remittance_information?': type('string | null').describe(
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        ),
        'statement_descriptor?': type('string | null').describe(
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
        ),
        'status?': type("'reconciled' | null").describe(
          "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
        ),
        'type?': ExpectedPaymentTypeSchema,
      }),
    )
    .output(ExpectedPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccounts: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'external_id?': 'string',
        'party_name?': 'string',
        'per_page?': 'number.integer',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(ExternalAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccounts: t.procedure
    .input(ExternalAccountCreateRequestSchema)
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExternalAccountsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiExternalAccountsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiExternalAccountsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'account_type?': ExternalAccountTypeSchema,
        'counterparty_id?': 'string.uuid | null',
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
        ),
        'name?': type('string | null').describe(
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
        ),
        'party_address?': type(AddressRequestSchema).or('null'),
        'party_name?': type('string').describe(
          "If this value isn't provided, it will be inherited from the counterparty's name.",
        ),
        'party_type?': type("'business' | 'individual' | null").describe(
          'Either `individual` or `business`.',
        ),
      }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdCompleteVerification: t.procedure
    .input(
      type({ id: 'string.uuid', 'amounts?': type('number.integer[]').and(type('unknown[] <= 2')) }),
    )
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiExternalAccountsIdVerify: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'currency?': CurrencySchema.describe(
          'Defaults to the currency of the originating account.',
        ),
        'fallback_type?': type("'ach'").describe(
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
        ),
        originating_account_id: type('string.uuid').describe(
          'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
        ),
        payment_type: type
          .enumerated(
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          )
          .describe('Can be `ach`, `eft`, or `rtp`.'),
        'priority?': type("'high' | 'normal'").describe(
          'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
        ),
      }),
    )
    .output(type(ExternalAccountSchema).or(ExternalAccountVerificationAttemptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotes: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'base_currency?': 'string',
        'effective_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'effective_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'internal_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'target_currency?': 'string',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(ForeignExchangeQuoteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiForeignExchangeQuotes: t.procedure
    .input(ForeignExchangeQuoteCreateRequestSchema)
    .output(ForeignExchangeQuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiForeignExchangeQuotesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ForeignExchangeQuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHolds: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'status?': "'active' | 'resolved' | null",
        'target_id?': 'string.uuid | null',
        'target_type?': "'payment_order' | null",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(HoldSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHolds: t.procedure
    .input(
      type({
        'metadata?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Additional metadata for the hold'),
        'reason?': type('string | null').describe('The reason for the hold'),
        status: type("'active'").describe('The status of the hold'),
        target_id: type('string.uuid').describe('The ID of the target to hold'),
        target_type: type("'payment_order'").describe('The type of target to hold'),
      }),
    )
    .output(HoldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHoldsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(HoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiHoldsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'resolution?': type('string | null').describe('The resolution of the hold'),
        status: type("'resolved'").describe('The new status of the hold'),
      }),
    )
    .output(HoldSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiIdentifications: t.procedure
    .input(StandaloneIdentificationCreateRequestSchema)
    .output(IdentificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentificationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(IdentificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentificationsId: t.procedure
    .input(
      type({
        id: 'string',
        'expiration_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe(
            'The date when the Identification is no longer considered valid by the issuing authority.',
          ),
        'id_number?': type('string').describe('The ID number of identification document.'),
        'id_type?': type
          .enumerated(
            'ad_nrt',
            'ae_eid',
            'ae_trn',
            'ag_tin',
            'ai_tin',
            'al_nid',
            'al_nipt',
            'am_tin',
            'ao_nif',
            'ar_cuil',
            'ar_cuit',
            'at_atin',
            'at_vat',
            'au_abn',
            'au_tfn',
            'aw_tin',
            'az_pin',
            'bb_tin',
            'bd_tin',
            'be_ent',
            'be_nrn',
            'bf_ifu',
            'bg_egn',
            'bh_cpr',
            'bh_vat',
            'bj_ifu',
            'bo_nit',
            'br_cnpj',
            'br_cpf',
            'bs_tin',
            'bt_bin',
            'bw_tin',
            'bz_tin',
            'ca_bn',
            'ca_sin',
            'ch_ahv',
            'ch_uid',
            'ci_ncc',
            'cl_run',
            'cl_rut',
            'cm_niu',
            'co_cedulas',
            'co_nit',
            'cr_cpf',
            'cw_crib',
            'cy_tin',
            'cz_ico',
            'cz_rc',
            'de_stid',
            'de_stnr',
            'de_vat',
            'dk_cpr',
            'dk_cvr',
            'dm_tin',
            'do_cedula',
            'do_rnc',
            'drivers_license',
            'ec_ruc',
            'ee_ik',
            'ee_rk',
            'es_nie',
            'es_nif',
            'fi_hetu',
            'fi_ytj',
            'fj_tin',
            'fo_ptal',
            'fr_nif',
            'fr_siren',
            'fr_vat',
            'gb_nino',
            'gb_utr',
            'gb_vat',
            'gd_tin',
            'ge_ic',
            'ge_pn',
            'ge_tin',
            'generic_international',
            'gg_sin',
            'gh_pin',
            'gh_tin',
            'gi_trn',
            'gl_cpr',
            'gl_ger',
            'gm_tin',
            'gr_vat',
            'gt_nit',
            'hk_brn',
            'hk_hkid',
            'hn_id',
            'hn_rtn',
            'hr_oib',
            'hu_adj',
            'hu_anum',
            'id_nik',
            'id_npwp',
            'ie_pps',
            'ie_trn',
            'il_cn',
            'il_pin',
            'im_trn',
            'in_lei',
            'is_knt',
            'it_cf',
            'it_piva',
            'je_ssn',
            'je_tin',
            'jm_trn',
            'jo_tin',
            'jp_hb',
            'jp_mn',
            'ke_pin',
            'kg_pin',
            'kn_tin',
            'kr_brn',
            'kr_crn',
            'kr_rrn',
            'kw_cid',
            'kz_bin',
            'kz_iin',
            'la_tin',
            'lc_tin',
            'li_peid',
            'lk_tin',
            'ls_tin',
            'lt_ak',
            'lt_jak',
            'lu_mtc',
            'lu_vat',
            'lv_pk',
            'lv_rn',
            'md_idnp',
            'me_jmbg',
            'me_pib',
            'mg_nif',
            'mh_ssn',
            'mo_bir',
            'mo_tin_b',
            'mo_tin_i',
            'mr_nif',
            'mt_tin',
            'mt_vat',
            'mu_tan',
            'mw_tpin',
            'mx_curp',
            'mx_ine',
            'mx_rfc',
            'my_npc',
            'my_nric',
            'my_tin_b',
            'mz_nuit',
            'na_tin',
            'national_id',
            'nl_bsn',
            'nl_btw',
            'nl_rsin',
            'no_fdn',
            'no_mva',
            'no_orgnr',
            'nr_tin',
            'nz_ird',
            'om_cid',
            'pa_cedula',
            'pa_ruc',
            'passport',
            'pe_ruc',
            'pg_tin',
            'ph_tin',
            'pl_nip',
            'pl_pesel',
            'pt_nif',
            'py_ruc',
            'qa_qid',
            'qa_tin',
            'ro_cnp',
            'ro_cui',
            'rw_tin',
            'sa_tin',
            'sa_vat',
            'se_orgnr',
            'se_pnmr',
            'sg_fin',
            'sg_nric',
            'sg_uen',
            'si_dav',
            'si_tin',
            'sk_ico',
            'sk_rc',
            'sl_tin',
            'sm_ssi',
            'sz_tin',
            'tg_nif',
            'th_jid',
            'th_pin',
            'tj_inn',
            'to_tin',
            'tr_tckn',
            'tt_bir',
            'tw_nric',
            'tw_ubn',
            'ug_tin',
            'us_ein',
            'us_itin',
            'us_ssn',
            'uy_rut',
            'uz_inn',
            'uz_pin',
            'vn_tin',
            'za_trn',
            'za_vat',
            'zm_tpin',
          )
          .describe('The type of ID number.'),
        'issuing_country?': type('string | null').describe(
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
        ),
        'issuing_region?': type('string | null').describe(
          'The region in which the identifcation was issued.',
        ),
      }),
    )
    .output(IdentificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetails: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'as_of_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'as_of_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'direction?': "'credit' | 'debit'",
        'per_page?': 'number.integer',
        'status?': "'completed' | 'failed' | 'held' | 'pending' | 'returned'",
        'subtype?': 'string',
        'type?':
          "'ach' | 'au_becs' | 'bacs' | 'book' | 'check' | 'eft' | 'neft' | 'nz_becs' | 'rtp' | 'sepa' | 'stablecoin' | 'wire' | 'zengin'",
        'virtual_account_id?': 'string.uuid',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(IncomingPaymentDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIncomingPaymentDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(IncomingPaymentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIncomingPaymentDetailsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
        ),
      }),
    )
    .output(IncomingPaymentDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccounts: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'currency?': CurrencySchema,
        'external_id?': 'string',
        'legal_entity_id?': 'string.uuid',
        'payment_direction?': "'credit' | 'debit'",
        'payment_type?': type.enumerated(
          'ach',
          'au_becs',
          'bacs',
          'book',
          'card',
          'chats',
          'check',
          'cross_border',
          'dk_nets',
          'eft',
          'gb_fps',
          'masav',
          'mx_ccen',
          'neft',
          'nics',
          'nz_becs',
          'pl_elixir',
          'rtp',
          'se_bankgirot',
          'sepa',
          'sg_giro',
          'sic',
          'stablecoin',
          'wire',
          'zengin',
        ),
        'per_page?': 'number.integer',
        'status?': "'active' | 'pending_activation' | 'suspended' | 'pending_closure' | 'closed'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(InternalAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccounts: t.procedure
    .input(InternalAccountCreateRequestSchema)
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'allowed_ach_debit_company_ids?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
          ).array(),
        )
          .or('null')
          .describe(
            'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
          ),
        'contra_ledger_account_id?': type('string').describe(
          'The Contra Ledger Account associated to this account.',
        ),
        'counterparty_id?': type('string').describe('The Counterparty associated to this account.'),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'ledger_account_id?': type('string').describe(
          'The Ledger Account associated to this account.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
        ),
        'name?': type('string').describe('The nickname for the internal account.'),
        'parent_account_id?': type('string').describe(
          'The parent internal account for this account.',
        ),
        'party_address?': type(AddressRequestSchema)
          .or('null')
          .describe(
            "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
          ),
        'party_type?': type("'individual' | 'business' | null").describe(
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        ),
        'status?': type("'pending_closure'").describe(
          'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
        ),
      }),
    )
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsIdRequestClosure: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesId: t.procedure
    .input(
      type({
        id: 'string',
        internal_account_id: 'string',
        identifier: type('string').describe(
          'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
        ),
      }),
    )
    .output(AccountCapabilitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      type({
        internal_account_id: 'string.uuid',
        'after_cursor?': 'string | null',
        'as_of_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'balance_report_type?': "'intraday' | 'other' | 'previous_day' | 'real_time'",
        'per_page?': 'number.integer',
      }),
    )
    .output(type(BalanceReportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInternalAccountsInternalAccountIdBalanceReports: t.procedure
    .input(
      type({
        internal_account_id: 'string.uuid',
        as_of_date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The date of the balance report in local time.'),
        as_of_time: type('string').describe(
          'The time (24-hour clock) of the balance report in local time.',
        ),
        balance_report_type: type("'intraday' | 'other' | 'previous_day' | 'real_time'").describe(
          'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
        ),
        balances: type(BalanceCreateRequestSchema)
          .array()
          .describe('An array of `Balance` objects.'),
      }),
    )
    .output(BalanceReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(type({ id: "string.uuid | 'latest'", internal_account_id: 'string.uuid' }))
    .output(BalanceReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInternalAccountsInternalAccountIdBalanceReportsId: t.procedure
    .input(type({ id: 'string.uuid', internal_account_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoices: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'due_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'due_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expected_payment_id?': 'string.uuid',
        'number?': 'string',
        'originating_account_id?': 'string.uuid',
        'payment_order_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'status?': "'draft' | 'paid' | 'partially_paid' | 'payment_pending' | 'unpaid' | 'voided'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoices: t.procedure
    .input(InvoiceCreateRequestSchema)
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'contact_details?': type(ContactDetailSchema)
          .array()
          .describe("The invoicer's contact details displayed at the top of the invoice."),
        'counterparty_billing_address?': type(
          type({
            country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
            line1: 'string',
            'line2?': 'string',
            locality: type('string').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            postal_code: type('string').describe('The postal code of the address.'),
            region: type('string').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe("The counterparty's billing address."),
        'counterparty_id?': type('string').describe(
          'The ID of the counterparty receiving the invoice.',
        ),
        'counterparty_shipping_address?': type(
          type({
            country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
            line1: 'string',
            'line2?': 'string',
            locality: type('string').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            postal_code: type('string').describe('The postal code of the address.'),
            region: type('string').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe(
            "The counterparty's shipping address where physical goods should be delivered.",
          ),
        'currency?': CurrencySchema.describe(
          'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
        ),
        'description?': type('string').describe('A free-form description of the invoice.'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A future date by when the invoice needs to be paid.'),
        'fallback_payment_method?': type('string | null').describe(
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
        ),
        'invoice_line_items?': type(type(InvoiceLineItemCreateRequestSchema).array())
          .or('null')
          .describe(
            'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
          ),
        'invoicer_address?': type(
          type({
            country: type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
            line1: 'string',
            'line2?': 'string',
            locality: type('string').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            postal_code: type('string').describe('The postal code of the address.'),
            region: type('string').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe("The invoice issuer's business address."),
        'invoicer_name?': type('string | null').describe(
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
        ),
        'metadata?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          ),
        'notification_email_addresses?': type('string[] | null').describe(
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
        ),
        'notifications_enabled?': type('boolean').describe(
          'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
        ),
        'originating_account_id?': type('string').describe(
          'The ID of the internal account the invoice should be paid to.',
        ),
        'payment_effective_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
        ),
        'payment_method?': type("'ui' | 'manual' | 'automatic'").describe(
          "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
        ),
        'payment_type?': PaymentOrderTypeSchema,
        'receiving_account_id?': type('string.uuid').describe(
          'The receiving account ID. Can be an `external_account`.',
        ),
        'recipient_email?': type('string | null').describe(
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        ),
        'recipient_name?': type('string | null').describe(
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        ),
        'remind_after_overdue_days?': type('number.integer[] | null').describe(
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
        ),
        'status?': type('string').describe(
          'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
        ),
        'virtual_account_id?': type('string.uuid | null').describe(
          'The ID of the virtual account the invoice should be paid to.',
        ),
      }),
    )
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiInvoicesIdPaymentOrdersPaymentOrderId: t.procedure
    .input(type({ id: 'string', payment_order_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      type({
        invoice_id: 'string.uuid',
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(InvoiceLineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInvoicesInvoiceIdInvoiceLineItems: t.procedure
    .input(
      type({
        invoice_id: 'string.uuid',
        'description?': type('string').describe(
          'An optional free-form description of the line item.',
        ),
        'direction?': type('string').describe(
          "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        name: type('string').describe(
          'The name of the line item, typically a product or SKU name.',
        ),
        'quantity?': type('number.integer').describe(
          'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
        ),
        unit_amount: type('number.integer').describe(
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
        ),
        'unit_amount_decimal?': type('string').describe(
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(type({ id: 'string.uuid', invoice_id: 'string.uuid' }))
    .output(InvoiceLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(type({ id: 'string.uuid', invoice_id: 'string.uuid' }))
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInvoicesInvoiceIdInvoiceLineItemsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        invoice_id: 'string.uuid',
        'description?': type('string').describe(
          'An optional free-form description of the line item.',
        ),
        'direction?': type('string').describe(
          "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string').describe(
          'The name of the line item, typically a product or SKU name.',
        ),
        'quantity?': type('number.integer').describe(
          'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
        ),
        'unit_amount?': type('number.integer').describe(
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
        ),
        'unit_amount_decimal?': type('string').describe(
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
        ),
      }),
    )
    .output(InvoiceLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntries: t.procedure
    .input(
      type({
        journal_report_id: 'string.uuid',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalEntriesId: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJournalReports: t.procedure
    .input(type({ 'status?': "'draft' | 'published' | 'ready'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalReportsId: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiJournalReportsId: t.procedure
    .input(type({ id: 'string.uuid', 'metadata?': type({}), 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSources: t.procedure
    .input(
      type({
        'journal_entry_id?': 'string.uuid',
        'journal_report_id?': 'string.uuid',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'source_id?': 'string.uuid',
        'source_type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJournalSourcesId: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLedgerAccountBalanceMonitors: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'ledger_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'id[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerAccountBalanceMonitorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountBalanceMonitors: t.procedure
    .input(LedgerAccountBalanceMonitorCreateRequestSchema)
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountBalanceMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountBalanceMonitorsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string').describe(
          'An optional, free-form description for internal use.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
      }),
    )
    .output(LedgerAccountBalanceMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategories: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'balances?': type({
          'effective_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          '+': 'reject',
        }),
        'currency?': 'string',
        'external_id?': 'string',
        'ledger_account_id?': 'string.uuid',
        'ledger_id?': 'string.uuid',
        'name?': 'string',
        'parent_ledger_account_category_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'id[]?': 'string[]',
        'name[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerAccountCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountCategories: t.procedure
    .input(LedgerAccountCategoryCreateRequestSchema)
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountCategoriesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'balances?': type({
          'as_of_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'effective_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          '+': 'reject',
        }),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountCategoriesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string | null').describe(
          'The description of the ledger account category.',
        ),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string').describe('The name of the ledger account category.'),
      }),
    )
    .output(LedgerAccountCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(type({ id: 'string.uuid', sub_category_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId: t.procedure
    .input(type({ id: 'string.uuid', sub_category_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(type({ id: 'string.uuid', ledger_account_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId: t.procedure
    .input(type({ id: 'string.uuid', ledger_account_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlements: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'ledger_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'settled_ledger_account_id?': 'string.uuid',
        'settlement_entry_direction?': 'string',
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerAccountSettlementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountSettlements: t.procedure
    .input(LedgerAccountSettlementCreateRequestSchema)
    .output(LedgerAccountSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountSettlementsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountSettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string | null').describe(
          'The description of the ledger account settlement.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'skip_settlement_ledger_transaction?': type('boolean | null').describe(
          'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
        ),
        'status?': type("'posted' | 'archived'").describe(
          'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
        ),
      }),
    )
    .output(LedgerAccountSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      type({
        id: 'string',
        ledger_entry_ids: type('string.uuid[] | null').describe(
          'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountSettlementsIdLedgerEntries: t.procedure
    .input(
      type({
        id: 'string',
        ledger_entry_ids: type('string.uuid[] | null').describe(
          'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccountStatements: t.procedure
    .input(LedgerAccountStatementCreateRequestSchema)
    .output(LedgerAccountStatementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountStatementsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountStatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccounts: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'available_balance_amount?': type({
          'eq?': 'number.integer',
          'gt?': 'number.integer',
          'gte?': 'number.integer',
          'lt?': 'number.integer',
          'lte?': 'number.integer',
          'not_eq?': 'number.integer',
          '+': 'reject',
        }),
        'balances?': type({
          'as_of_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'effective_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'effective_at_lower_bound?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'effective_at_upper_bound?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          '+': 'reject',
        }),
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'currency?': 'string',
        'external_id?': 'string',
        'ledger_account_category_id?': 'string.uuid',
        'ledger_id?': 'string.uuid',
        'normal_balance?': "'credit' | 'debit'",
        'pending_balance_amount?': type({
          'eq?': 'number.integer',
          'gt?': 'number.integer',
          'gte?': 'number.integer',
          'lt?': 'number.integer',
          'lte?': 'number.integer',
          'not_eq?': 'number.integer',
          '+': 'reject',
        }),
        'per_page?': 'number.integer',
        'posted_balance_amount?': type({
          'eq?': 'number.integer',
          'gt?': 'number.integer',
          'gte?': 'number.integer',
          'lt?': 'number.integer',
          'lte?': 'number.integer',
          'not_eq?': 'number.integer',
          '+': 'reject',
        }),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': 'string[]',
        'name[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerAccounts: t.procedure
    .input(LedgerAccountCreateRequestSchema)
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerAccountsId: t.procedure
    .input(
      type({
        id: 'string',
        'balances?': type({
          'as_of_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'as_of_lock_version?': 'number.integer',
          'effective_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'effective_at_lower_bound?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'effective_at_upper_bound?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          '+': 'reject',
        }),
      }),
    )
    .output(LedgerAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgerAccountsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerAccountsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string | null').describe('The description of the ledger account.'),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string').describe('The name of the ledger account.'),
      }),
    )
    .output(LedgerAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntries: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'amount?': type({
          'eq?': 'number.integer',
          'gt?': 'number.integer',
          'gte?': 'number.integer',
          'lt?': 'number.integer',
          'lte?': 'number.integer',
        }),
        'as_of_lock_version?': 'number.integer',
        'direction?': "'credit' | 'debit'",
        'effective_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'effective_date?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        }),
        'ledger_account_category_id?': 'string.uuid',
        'ledger_account_id?': 'string.uuid',
        'ledger_account_lock_version?': type({ '[string]': 'number.integer' }),
        'ledger_account_payout_id?': 'string.uuid',
        'ledger_account_settlement_id?': 'string.uuid',
        'ledger_account_statement_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'order_by?': type({
          'created_at?': "'asc' | 'desc'",
          'effective_at?': "'asc' | 'desc'",
          '+': 'reject',
        }),
        'per_page?': 'number.integer',
        'show_balances?': 'boolean',
        'show_deleted?': 'boolean',
        'status?': "'pending' | 'posted' | 'archived'",
        'status[]?': type("'pending' | 'posted' | 'archived'").array(),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerEntriesId: t.procedure
    .input(type({ id: 'string.uuid', 'show_balances?': 'boolean' }))
    .output(LedgerEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerEntriesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
      }),
    )
    .output(LedgerEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionVersions: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'ledger_account_statement_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'version?': type({ '[string]': 'number.integer' }),
      }),
    )
    .output(type(LedgerTransactionVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactions: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'amount?': type({
          'eq?': 'number.integer',
          'gt?': 'number.integer',
          'gte?': 'number.integer',
          'lt?': 'number.integer',
          'lte?': 'number.integer',
        }),
        'effective_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'effective_date?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'external_id?': 'string',
        'ledger_account_category_id?': 'string.uuid',
        'ledger_account_id?': 'string.uuid',
        'ledger_account_settlement_id?': 'string.uuid',
        'ledger_id?': 'string.uuid',
        'ledgerable_id?': 'string.uuid',
        'ledgerable_type?':
          "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
        'order_by?': type({
          'created_at?': "'asc' | 'desc'",
          'effective_at?': "'asc' | 'desc'",
          '+': 'reject',
        }),
        'partially_posts_ledger_transaction_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'posted_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'reverses_ledger_transaction_id?': 'string.uuid',
        'status?': type("'pending' | 'posted' | 'archived'").or(
          type("'pending' | 'posted' | 'archived'").array(),
        ),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerTransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactions: t.procedure
    .input(LedgerTransactionCreateRequestSchema)
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LedgerTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgerTransactionsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string | null').describe('An optional description for internal use.'),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
        ),
        'external_id?': type('string | null').describe(
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
        ),
        'ledger_entries?': type(LedgerEntryCreateRequestSchema)
          .array()
          .describe('An array of ledger entry objects.'),
        'ledgerable_id?': type('string.uuid').describe(
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
        ),
        'ledgerable_type?': type(
          "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
        ).describe(
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'status?': type("'archived' | 'pending' | 'posted'").describe(
          'To post a ledger transaction at creation, use `posted`.',
        ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdPartialPost: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string').describe(
          'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
        ),
        'effective_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        posted_ledger_entries: type(LedgerEntryPartialPostCreateRequestSchema)
          .array()
          .describe(
            'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
          ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgerTransactionsIdReversal: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string').describe(
          'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
        ),
        'effective_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
          ),
        'external_id?': type('string').describe('Must be unique within the ledger.'),
        'ledgerable_id?': type('string.uuid').describe(
          "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
        ),
        'ledgerable_type?': type(
          "'expected_payment' | 'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
        ).describe(
          "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
        ),
        'status?': type("'archived' | 'pending' | 'posted'").describe(
          'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
        ),
      }),
    )
    .output(LedgerTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgerTransactionsIdVersions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'per_page?': 'number.integer',
        'version?': type({ '[string]': 'number.integer' }),
        'id[]?': 'string[]',
      }),
    )
    .output(type(LedgerTransactionVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgers: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': 'string[]',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LedgerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLedgers: t.procedure
    .input(LedgerCreateRequestSchema)
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLedgersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLedgersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLedgersId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'description?': type('string | null').describe(
          'An optional free-form description for internal use.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'name?': type('string').describe('The name of the ledger.'),
      }),
    )
    .output(LedgerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntities: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'external_id?': 'string',
        'legal_entity_type?': "'business' | 'individual'",
        'per_page?': 'number.integer',
        'show_deleted?': 'string',
        'status?': "'pending' | 'draft' | 'active' | 'suspended' | 'denied'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(LegalEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntities: t.procedure
    .input(LegalEntityCreateRequestSchema)
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLegalEntitiesId: t.procedure
    .input(type({ id: 'string' }))
    .output(LegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLegalEntitiesId: t.procedure
    .input(
      type({
        id: 'string',
        'addresses?': type(LegalEntityAddressCreateRequestSchema)
          .array()
          .describe('A list of addresses for the entity.'),
        'bank_settings?': type(LegalEntityBankSettingSchema).or('null'),
        'business_description?': type('string | null').describe('A description of the business.'),
        'business_designation?': type(
          "'exempt_financial_institution' | 'non_operating_business' | null",
        ).describe('Legal designation associated with the business.'),
        'business_name?': type('string | null').describe("The business's legal business name."),
        'citizenship_country?': type('string | null').describe(
          'The country of citizenship for an individual.',
        ),
        'country_of_incorporation?': type('string | null').describe(
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        ),
        'date_formed?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe("A business's formation date (YYYY-MM-DD)."),
        'date_of_birth?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe("An individual's date of birth (YYYY-MM-DD)."),
        'doing_business_as_names?': type(
          type('string').describe(
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          ),
        ).array(),
        'email?': type('string | null').describe("The entity's primary email."),
        'expected_activity_volume?': type('number.integer | null').describe(
          'Monthly expected transaction volume in USD.',
        ),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'first_name?': type('string | null').describe("An individual's first name."),
        'identifications?': type(IdentificationCreateRequestSchema)
          .array()
          .describe('A list of identifications for the legal entity.'),
        'industry_classifications?': type(LegalEntityIndustryClassificationSchema)
          .array()
          .describe('A list of industry classifications for the legal entity.'),
        'intended_use?': type('string | null').describe(
          'A description of the intended use of the legal entity.',
        ),
        'last_name?': type('string | null').describe("An individual's last name."),
        'legal_structure?': type(
          "'corporation' | 'llc' | 'non_profit' | 'partnership' | 'sole_proprietorship' | 'trust' | null",
        ).describe("The business's legal structure."),
        'listed_exchange?': type('string | null').describe('ISO 10383 market identifier code.'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'middle_name?': type('string | null').describe("An individual's middle name."),
        'operating_jurisdictions?': type('string[]').describe(
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        ),
        'phone_numbers?': type(
          type({
            'phone_number?': type('string').describe(
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            ),
          }).describe('A list of phone numbers in E.164 format.'),
        ).array(),
        'politically_exposed_person?': type('boolean | null').describe(
          'Whether the individual is a politically exposed person.',
        ),
        'preferred_name?': type('string | null').describe("An individual's preferred name."),
        'prefix?': type('string | null').describe("An individual's prefix."),
        'primary_social_media_sites?': type('string[]').describe(
          "A list of the entity's primary social media URLs.",
        ),
        'regulators?': type(type(LegalEntityRegulatorSchema).array())
          .or('null')
          .describe('Array of regulatory bodies overseeing this institution.'),
        'risk_rating?': type("'low' | 'medium' | 'high' | null").describe(
          'The risk rating of the legal entity. One of low, medium, high.',
        ),
        'service_provider_legal_entity_id?': type('string.uuid | null').describe(
          'The UUID of the parent legal entity in the service provider tree.',
        ),
        'status?': type("'pending'").describe(
          'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
        ),
        'suffix?': type('string | null').describe("An individual's suffix."),
        'terms_of_use?': type(
          type({
            'accepted_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The ISO 8601 timestamp indicating when the terms of use were accepted.'),
            'ip_address?': type('string').describe(
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            ),
          }),
        )
          .or('null')
          .describe('Acceptance of terms of use by the legal entity.'),
        'third_party_verification?': type(ThirdPartyVerificationSchema)
          .or('null')
          .describe('Deprecated. Use `third_party_verifications` instead.'),
        'third_party_verifications?': type(ThirdPartyVerificationSchema)
          .array()
          .describe('A list of third-party verifications run by external vendors.'),
        'ticker_symbol?': type('string | null').describe(
          'Stock ticker symbol for publicly traded companies.',
        ),
        'wealth_and_employment_details?': type(LegalEntityWealthEmploymentDetailSchema).or('null'),
        'website?': type('string | null').describe("The entity's primary website URL."),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLegalEntityAssociations: t.procedure
    .input(LegalEntityAssociationCreateRequestSchema)
    .output(LegalEntityAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLegalEntityAssociationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(LegalEntityAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActions: t.procedure
    .input(
      type({
        'actionable_id?': 'string.uuid',
        'actionable_type?': 'string',
        'after_cursor?': 'string | null',
        'created_at?': type({
          'eq?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'gt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'gte?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lte?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'internal_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'status?':
          "'pending' | 'processable' | 'processing' | 'sent' | 'acknowledged' | 'failed' | 'cancelled'",
        'type?': "'void' | 'stop' | 'issue'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(PaymentActionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentActions: t.procedure
    .input(PaymentActionCreateRequestSchema)
    .output(PaymentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentActionsId: t.procedure
    .input(type({ id: 'string' }))
    .output(PaymentActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentActionsId: t.procedure
    .input(
      type({
        id: 'string',
        status: type(
          "'pending' | 'processable' | 'processing' | 'sent' | 'acknowledged' | 'failed' | 'cancelled'",
        ).describe(
          'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
        ),
      }),
    )
    .output(PaymentActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlows: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'client_token?': 'string',
        'counterparty_id?': 'string.uuid',
        'originating_account_id?': 'string.uuid',
        'payment_order_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'receiving_account_id?': 'string.uuid',
        'status?': 'string',
      }),
    )
    .output(type(PaymentFlowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentFlows: t.procedure
    .input(PaymentFlowCreateRequestSchema)
    .output(PaymentFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentFlowsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(PaymentFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentFlowsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        status: type("'cancelled'").describe(
          'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
        ),
      }),
    )
    .output(PaymentFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrders: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'created_at_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'direction?': "'credit' | 'debit'",
        'effective_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'effective_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'external_id?': 'string',
        'originating_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'priority?': "'high' | 'normal'",
        'process_after_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'process_after_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reference_number?': 'string',
        'status?':
          "'approved' | 'cancelled' | 'completed' | 'denied' | 'failed' | 'held' | 'needs_approval' | 'pending' | 'processing' | 'returned' | 'reversed' | 'sent' | 'stopped'",
        'transaction_id?': 'string.uuid',
        'type?': type.enumerated(
          'ach',
          'au_becs',
          'bacs',
          'book',
          'card',
          'chats',
          'check',
          'cross_border',
          'dk_nets',
          'eft',
          'gb_fps',
          'masav',
          'mx_ccen',
          'neft',
          'nics',
          'nz_becs',
          'pl_elixir',
          'rtp',
          'se_bankgirot',
          'sepa',
          'sg_giro',
          'sic',
          'stablecoin',
          'wire',
          'zengin',
        ),
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(PaymentOrderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrders: t.procedure
    .input(PaymentOrderCreateRequestSchema)
    .output(PaymentOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersCreateAsync: t.procedure
    .input(PaymentOrderAsyncCreateRequestSchema)
    .output(AsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(PaymentOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPaymentOrdersId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'accounting?': AccountingSchema,
        'accounting_category_id?': type('string.uuid | null').describe(
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        ),
        'accounting_ledger_class_id?': type('string.uuid | null').describe(
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        ),
        'amount?': type('number.integer').describe(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
        ),
        'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        ),
        'counterparty_id?': type('string.uuid | null').describe(
          'Required when receiving_account_id is passed the ID of an external account.',
        ),
        'currency?': CurrencySchema.describe(
          'Defaults to the currency of the originating account.',
        ),
        'description?': type('string | null').describe('An optional description for internal use.'),
        'direction?': type("'credit' | 'debit'").describe(
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
        ),
        'effective_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
        ),
        'end_to_end_id?': type('string | null').describe(
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        ),
        'expires_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'RFP payments require an expires_at. This value must be past the effective_date.',
          ),
        'external_id?': type('string | null').describe(
          'An optional user-defined 180 character unique identifier.',
        ),
        'fallback_type?': type("'ach'").describe(
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
        ),
        'foreign_exchange_contract?': type('string | null').describe(
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        ),
        'foreign_exchange_indicator?': type(
          "'fixed_to_variable' | 'variable_to_fixed' | null",
        ).describe(
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        ),
        'line_items?': type(LineItemRequestSchema)
          .array()
          .describe('An array of line items that must sum up to the amount of the payment order.'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'nsf_protected?': type('boolean').describe(
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
        ),
        'originating_account_id?': type('string.uuid').describe(
          "The ID of one of your organization's internal accounts.",
        ),
        'originating_party_address?': type(
          type({
            'country?': type('string | null').describe(
              'Country code conforms to [ISO 3166-1 alpha-2]',
            ),
            'line1?': 'string | null',
            'line2?': 'string | null',
            'locality?': type('string | null').describe(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
            'postal_code?': type('string | null').describe('The postal code of the address.'),
            'region?': type('string | null').describe(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          }),
        )
          .or('null')
          .describe(
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          ),
        'originating_party_name?': type('string | null').describe(
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        ),
        'originating_secondary_party_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
          ),
        )
          .or('null')
          .describe(
            "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
          ),
        'priority?': type("'high' | 'normal'").describe(
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
        ),
        'process_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
          ),
        'purpose?': type('string | null').describe(
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        ),
        'receiving_account?': type({
          'account_details?': type(
            type({
              account_number: 'string',
              'account_number_type?':
                "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
            }),
          ).array(),
          'account_type?': ExternalAccountTypeSchema,
          'contact_details?': type(ContactDetailCreateRequestSchema).array(),
          'external_id?': type('string | null').describe(
            'An optional user-defined 180 character unique identifier.',
          ),
          'ledger_account?': LedgerAccountCreateRequestSchema.describe(
            'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
          ),
          'metadata?': type({ '[string]': 'string' }).describe(
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          ),
          'name?': type('string | null').describe(
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
          ),
          'party_address?': AddressRequestSchema.describe('Required if receiving wire payments.'),
          'party_identifier?': 'string',
          'party_name?': type('string').describe(
            "If this value isn't provided, it will be inherited from the counterparty's name.",
          ),
          'party_type?': type("'business' | 'individual' | null").describe(
            'Either `individual` or `business`.',
          ),
          'plaid_processor_token?': type('string').describe(
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          ),
          'routing_details?': type(
            type({
              'payment_type?': type.enumerated(
                'ach',
                'au_becs',
                'bacs',
                'book',
                'card',
                'chats',
                'check',
                'cross_border',
                'dk_nets',
                'eft',
                'gb_fps',
                'masav',
                'mx_ccen',
                'neft',
                'nics',
                'nz_becs',
                'pl_elixir',
                'rtp',
                'se_bankgirot',
                'sepa',
                'sg_giro',
                'sic',
                'stablecoin',
                'wire',
                'zengin',
              ),
              routing_number: 'string',
              routing_number_type: type.enumerated(
                'aba',
                'au_bsb',
                'br_codigo',
                'ca_cpa',
                'chips',
                'cnaps',
                'dk_interbank_clearing_code',
                'gb_sort_code',
                'hk_interbank_clearing_code',
                'il_bank_code',
                'in_ifsc',
                'jp_zengin_code',
                'my_branch_code',
                'mx_bank_identifier',
                'nz_national_clearing_code',
                'pl_national_clearing_code',
                'se_bankgiro_clearing_code',
                'sg_interbank_clearing_code',
                'swift',
                'vasp',
                'za_national_clearing_code',
              ),
            }),
          ).array(),
        }).describe(
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        ),
        'receiving_account_id?': type('string.uuid').describe(
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        ),
        'reconciliation_status?': type(
          "'unreconciled' | 'tentatively_reconciled' | 'reconciled'",
        ).describe('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
        'remittance_information?': type('string | null').describe(
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        ),
        'send_remittance_advice?': type('boolean | null').describe(
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        ),
        'statement_descriptor?': type('string | null').describe(
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        ),
        'status?': type(
          "'approved' | 'cancelled' | 'completed' | 'denied' | 'failed' | 'held' | 'needs_approval' | 'pending' | 'processing' | 'returned' | 'reversed' | 'sent' | 'stopped'",
        ).describe(
          'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
        ),
        'subtype?': PaymentOrderSubtypeSchema,
        'type?': PaymentOrderTypeSchema,
        'ultimate_originating_party_identifier?': type('string | null').describe(
          'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
        ),
        'ultimate_originating_party_name?': type('string | null').describe(
          'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
        ),
        'ultimate_receiving_party_identifier?': type('string | null').describe(
          'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
        ),
        'ultimate_receiving_party_name?': type('string | null').describe(
          'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
        ),
      }),
    )
    .output(PaymentOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      type({
        payment_order_id: 'string.uuid',
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(ReversalSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPaymentOrdersPaymentOrderIdReversals: t.procedure
    .input(
      type({
        payment_order_id: type('string.uuid').describe(
          'The id of the payment order being reversed.',
        ),
        'ledger_transaction?': LedgerTransactionCreateRequestSchema.describe(
          'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        reason: type(
          "'duplicate' | 'incorrect_amount' | 'incorrect_receiving_account' | 'date_earlier_than_intended' | 'date_later_than_intended'",
        ).describe(
          'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
        ),
      }),
    )
    .output(ReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentOrdersPaymentOrderIdReversalsReversalId: t.procedure
    .input(type({ payment_order_id: 'string.uuid', reversal_id: 'string.uuid' }))
    .output(ReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferences: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'reference_number?': 'string',
        'referenceable_id?': 'string.uuid',
        'referenceable_type?':
          "'payment_order' | 'return' | 'reversal' | 'incoming_payment_detail' | 'transaction'",
      }),
    )
    .output(type(PaymentReferenceObjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPaymentReferencesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(PaymentReferenceObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPing: t.procedure.output(PingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiReturns: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'internal_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'returnable_id?': 'string.uuid',
        'returnable_type?': "'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
      }),
    )
    .output(type(ReturnSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReturns: t.procedure
    .input(ReturnCreateRequestSchema)
    .output(ReturnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReturnsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsCasesIdResolve: t.procedure
    .input(
      type({
        id: 'string',
        'category?':
          "'onboarding.proof_of_address_failure' | 'onboarding.business_registry_verification_failure' | 'onboarding.tin_check_failure' | 'onboarding.ssn_check_failure' | 'onboarding.database_failure'",
      }),
    )
    .output(CaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSimulationsIncomingPaymentDetailsCreateAsync: t.procedure
    .input(IncomingPaymentDetailCreateRequestSchema)
    .output(IncomingPaymentDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSimulationsLegalEntitiesIdUpdateStatus: t.procedure
    .input(
      type({
        id: 'string',
        status: type("'active' | 'suspended' | 'denied'").describe(
          'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
        ),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItems: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'id?': type({ '[string]': 'string.uuid' }),
        'per_page?': 'number.integer',
        'transaction_id?': 'string.uuid',
        'type?': "'originating' | 'receiving' | null",
      }),
    )
    .output(type(TransactionLineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactionLineItems: t.procedure
    .input(TransactionLineItemCreateRequestSchema)
    .output(TransactionLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionLineItemsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TransactionLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionLineItemsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransactions: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'as_of_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'as_of_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'counterparty_id?': 'string.uuid',
        'description?': 'string',
        'direction?': 'string',
        'internal_account_id?': 'string.uuid',
        'payment_type?': 'string',
        'per_page?': 'number.integer',
        'posted?': 'boolean',
        'vendor_id?': 'string',
        'virtual_account_id?': 'string.uuid',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(TransactionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransactions: t.procedure
    .input(TransactionCreateRequestSchema)
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransactionsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiTransactionsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
        ),
      }),
    )
    .output(TransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsTransactionIdLineItems: t.procedure
    .input(
      type({
        transaction_id: 'string.uuid',
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
        'type?': "'originating' | 'receiving' | null",
      }),
    )
    .output(type(TransactionLineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiValidationsRoutingNumbers: t.procedure
    .input(
      type({
        routing_number: 'string',
        routing_number_type: type.enumerated(
          'aba',
          'au_bsb',
          'br_codigo',
          'ca_cpa',
          'chips',
          'cnaps',
          'dk_interbank_clearing_code',
          'gb_sort_code',
          'hk_interbank_clearing_code',
          'il_bank_code',
          'in_ifsc',
          'jp_zengin_code',
          'mx_bank_identifier',
          'my_branch_code',
          'nz_national_clearing_code',
          'pl_national_clearing_code',
          'se_bankgiro_clearing_code',
          'sg_interbank_clearing_code',
          'swift',
          'vasp',
          'za_national_clearing_code',
        ),
      }),
    )
    .output(RoutingNumberLookupRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountSettings: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'external_id?': 'string',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(VirtualAccountSettingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccountSettings: t.procedure
    .input(VirtualAccountSettingCreateRequestSchema)
    .output(VirtualAccountSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccounts: t.procedure
    .input(
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'external_id?': 'string',
        'internal_account_id?': 'string.uuid',
        'per_page?': 'number.integer',
        'metadata?': type({ '[string]': 'string' }),
      }),
    )
    .output(type(VirtualAccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiVirtualAccounts: t.procedure
    .input(VirtualAccountCreateRequestSchema)
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVirtualAccountsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(VirtualAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiVirtualAccountsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiVirtualAccountsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'counterparty_id?': 'string.uuid',
        'ledger_account_id?': type('string.uuid').describe(
          "The ledger account that you'd like to link to the virtual account.",
        ),
        'metadata?': type({ '[string]': 'string' }),
        'name?': 'string | null',
        'party_address?': type(AddressRequestSchema)
          .or('null')
          .describe(
            "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
          ),
      }),
    )
    .output(VirtualAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        accounts_type: AccountsTypeSchema,
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(AccountDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdAccountDetails: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        accounts_type: "'external_accounts'",
        account_number: type('string').describe('The account number for the bank account.'),
        'account_number_type?': type(
          "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
        ).describe(
          'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
        ),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    )
    .output(AccountDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdAccountDetailsId: t.procedure
    .input(
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        accounts_type: AccountsTypeSchema,
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(RoutingDetailSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAccountsTypeAccountIdRoutingDetails: t.procedure
    .input(
      type({
        account_id: 'string.uuid',
        accounts_type: "'external_accounts'",
        'payment_type?': type(
          type.enumerated(
            'ach',
            'au_becs',
            'bacs',
            'book',
            'card',
            'chats',
            'check',
            'cross_border',
            'dk_nets',
            'eft',
            'gb_fps',
            'masav',
            'mx_ccen',
            'neft',
            'nics',
            'nz_becs',
            'pl_elixir',
            'rtp',
            'se_bankgirot',
            'sepa',
            'sg_giro',
            'sic',
            'stablecoin',
            'wire',
            'zengin',
          ),
        )
          .or('null')
          .describe(
            'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
          ),
        routing_number: type('string').describe('The routing number of the bank.'),
        routing_number_type: type
          .enumerated(
            'aba',
            'au_bsb',
            'br_codigo',
            'ca_cpa',
            'chips',
            'cnaps',
            'dk_interbank_clearing_code',
            'gb_sort_code',
            'hk_interbank_clearing_code',
            'il_bank_code',
            'in_ifsc',
            'jp_zengin_code',
            'mx_bank_identifier',
            'my_branch_code',
            'nz_national_clearing_code',
            'pl_national_clearing_code',
            'se_bankgiro_clearing_code',
            'sg_interbank_clearing_code',
            'swift',
            'vasp',
            'za_national_clearing_code',
          )
          .describe(
            'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
          ),
      }),
    )
    .output(RoutingDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    )
    .output(RoutingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAccountsTypeAccountIdRoutingDetailsId: t.procedure
    .input(
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
        'after_cursor?': 'string | null',
        'document_type?': 'string',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(DocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocumentableTypeDocumentableIdDocuments: t.procedure
    .input(
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsId: t.procedure
    .input(
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
        id: 'string.uuid',
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentableTypeDocumentableIdDocumentsIdDownload: t.procedure
    .input(
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
        id: 'string.uuid',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItems: t.procedure
    .input(
      type({
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
        'after_cursor?': 'string | null',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(LineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    )
    .output(LineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiItemizableTypeItemizableIdLineItemsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
      }),
    )
    .output(LineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
