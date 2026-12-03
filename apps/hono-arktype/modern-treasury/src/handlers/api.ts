import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccountCapabilityUpdateRequestSchema,
  AccountCollectionFlowCreateRequestSchema,
  AccountCollectionFlowUpdateRequestSchema,
  AccountDetailCreateRequestSchema,
  AccountingSchema,
  AccountsTypeSchema,
  AddressRequestSchema,
  BalanceReportCreateRequestSchema,
  BulkRequestCreateRequestSchema,
  CaseResolveRequestSchema,
  ConnectionLegalEntityCreateRequestSchema,
  ConnectionLegalEntityUpdateRequestSchema,
  ContactDetailCreateRequestSchema,
  CounterpartyCollectAccountRequestSchema,
  CounterpartyCreateRequestSchema,
  CounterpartyUpdateRequestSchema,
  CurrencySchema,
  DocumentCreateRequestSchema,
  EmbeddableFlowCreateRequestSchema,
  EmbeddableFlowUpdateRequestSchema,
  ExpectedPaymentCreateRequestSchema,
  ExpectedPaymentUpdateRequestSchema,
  ExternalAccountCompleteVerificationRequestSchema,
  ExternalAccountCreateRequestSchema,
  ExternalAccountTypeSchema,
  ExternalAccountUpdateRequestSchema,
  ExternalAccountVerifyRequestSchema,
  ForeignExchangeQuoteCreateRequestSchema,
  IdentificationUpdateRequestSchema,
  IncomingPaymentDetailCreateRequestSchema,
  IncomingPaymentDetailUpdateRequestSchema,
  InternalAccountCreateRequestSchema,
  InternalAccountUpdateRequestSchema,
  InvoiceCreateRequestSchema,
  InvoiceLineItemCreateRequestSchema,
  InvoiceLineItemUpdateRequestSchema,
  InvoiceUpdateRequestSchema,
  LedgerAccountBalanceMonitorCreateRequestSchema,
  LedgerAccountBalanceMonitorUpdateRequestSchema,
  LedgerAccountCategoryCreateRequestSchema,
  LedgerAccountCategoryUpdateRequestSchema,
  LedgerAccountCreateRequestSchema,
  LedgerAccountSettlementCreateRequestSchema,
  LedgerAccountSettlementEntriesDeleteRequestSchema,
  LedgerAccountSettlementEntriesPatchRequestSchema,
  LedgerAccountSettlementUpdateRequestSchema,
  LedgerAccountStatementCreateRequestSchema,
  LedgerAccountUpdateRequestSchema,
  LedgerCreateRequestSchema,
  LedgerEntryUpdateRequestSchema,
  LedgerTransactionCreateRequestSchema,
  LedgerTransactionPartialPostCreateRequestSchema,
  LedgerTransactionReversalCreateRequestSchema,
  LedgerTransactionUpdateRequestSchema,
  LedgerUpdateRequestSchema,
  LegacyDocumentCreateRequestSchema,
  LegalEntityAssociationCreateRequestSchema,
  LegalEntityCreateRequestSchema,
  LegalEntityUpdateRequestSchema,
  LegalEntityUpdateStatusRequestSchema,
  LineItemUpdateRequestSchema,
  PaymentActionCreateRequestSchema,
  PaymentActionUpdateRequestSchema,
  PaymentFlowCreateRequestSchema,
  PaymentFlowUpdateRequestSchema,
  PaymentOrderAsyncCreateRequestSchema,
  PaymentOrderCreateRequestSchema,
  PaymentOrderDocumentCreateRequestSchema,
  PaymentOrderSubtypeSchema,
  PaymentOrderTypeSchema,
  PaymentOrderUpdateRequestSchema,
  ReturnCreateRequestSchema,
  ReversalCreateRequestSchema,
  RoutingDetailCreateRequestSchema,
  StandaloneIdentificationCreateRequestSchema,
  TransactionCreateRequestSchema,
  TransactionLineItemCreateRequestSchema,
  TransactionUpdateRequestSchema,
  VirtualAccountCreateRequestSchema,
  VirtualAccountSettingCreateRequestSchema,
  VirtualAccountUpdateRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/account_collection_flows',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'client_token?': 'string',
        'counterparty_id?': 'string.uuid',
        'external_account_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/account_collection_flows',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', AccountCollectionFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account_collection_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/account_collection_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', AccountCollectionFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests',
    sValidator(
      'query',
      type({
        'action_type?': "'create' | 'update' | 'delete'",
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resource_type?':
          "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item'",
        'status?': "'pending' | 'processing' | 'completed'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk_requests',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', BulkRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk_requests/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/bulk_results',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'entity_id?': 'string.uuid',
        'entity_type?':
          "'payment_order' | 'ledger_account' | 'ledger_transaction' | 'expected_payment' | 'transaction' | 'transaction_line_item' | 'bulk_error'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request_id?': 'string.uuid',
        'request_type?': "'bulk_request'",
        'status?': "'pending' | 'successful' | 'failed'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk_results/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cases',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'open' | 'resolved'",
        'subject_id?': 'string.uuid',
        'subject_type?': "'legal_entity'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cases/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/connection_legal_entities',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'connection_id?': 'string.uuid',
        'legal_entity_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'completed' | 'denied' | 'failed' | 'processing' | 'suspended'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connection_legal_entities',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ConnectionLegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connection_legal_entities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ConnectionLegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connections',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'entity?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'vendor_customer_id?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/counterparties',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CounterpartyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/counterparties/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/counterparties/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/counterparties/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CounterpartyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties/:id/collect_account',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CounterpartyCollectAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'documentable_id?': 'string.uuid',
        'documentable_type?':
          "'connection' | 'counterparty' | 'expected_payment' | 'identification' | 'incoming_payment_detail' | 'internal_account' | 'legal_entity' | 'payment_order' | 'return' | 'transaction'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('form', DocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/documents/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/documents/:id/download', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/embeddable_flows',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': 'string',
        'template?': "'legal_entity_onboarding' | 'account_collection' | 'payment'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/embeddable_flows',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EmbeddableFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/embeddable_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', EmbeddableFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resource?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/events/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/expected_payments',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/expected_payments',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ExpectedPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/expected_payments/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/expected_payments/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/expected_payments/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ExpectedPaymentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'external_id?': 'string',
        'party_name?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ExternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/external_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/external_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/external_accounts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ExternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/complete_verification',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ExternalAccountCompleteVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/verify',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ExternalAccountVerifyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'target_currency?': 'string',
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/foreign_exchange_quotes',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ForeignExchangeQuoteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/foreign_exchange_quotes/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/holds',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'active' | 'resolved' | null",
        'target_id?': 'string.uuid | null',
        'target_type?': "'payment_order' | null",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/holds',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator(
      'json',
      type({
        'metadata?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Additional metadata for the hold'),
        'reason?': type('string | null').describe('The reason for the hold'),
        status: type("'active'").describe('The status of the hold'),
        target_id: type('string.uuid').describe('The ID of the target to hold'),
        target_type: type("'payment_order'").describe('The type of target to hold'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/holds/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/holds/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'resolution?': type('string | null').describe('The resolution of the hold'),
        status: type("'resolved'").describe('The new status of the hold'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identifications',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', StandaloneIdentificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/identifications/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/identifications/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', IdentificationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'as_of_date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'as_of_date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'direction?': "'credit' | 'debit'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'completed' | 'failed' | 'held' | 'pending' | 'returned'",
        'subtype?': 'string',
        'type?':
          "'ach' | 'au_becs' | 'bacs' | 'book' | 'check' | 'eft' | 'neft' | 'nz_becs' | 'rtp' | 'sepa' | 'stablecoin' | 'wire' | 'zengin'",
        'virtual_account_id?': 'string.uuid',
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/incoming_payment_details/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', IncomingPaymentDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'active' | 'pending_activation' | 'suspended' | 'pending_closure' | 'closed'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', InternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/internal_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/internal_accounts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', InternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:id/request_closure',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    sValidator('param', type({ id: 'string', internal_account_id: 'string' })),
    sValidator('json', AccountCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    sValidator('param', type({ internal_account_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'as_of_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'balance_report_type?': "'intraday' | 'other' | 'previous_day' | 'real_time'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    sValidator('param', type({ internal_account_id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', BalanceReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    sValidator('param', type({ id: "string.uuid | 'latest'", internal_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    sValidator('param', type({ id: 'string.uuid', internal_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': "'draft' | 'paid' | 'partially_paid' | 'payment_pending' | 'unpaid' | 'voided'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', InvoiceCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/invoices/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/invoices/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', InvoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/invoices/:id/payment_orders/:payment_order_id',
    sValidator('param', type({ id: 'string', payment_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items',
    sValidator('param', type({ invoice_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices/:invoice_id/invoice_line_items',
    sValidator('param', type({ invoice_id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', InvoiceLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    sValidator('json', InvoiceLineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_entries',
    sValidator(
      'query',
      type({
        journal_report_id: 'string.uuid',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_entries/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/journal_reports',
    sValidator('query', type({ 'status?': "'draft' | 'published' | 'ready'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_reports/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/journal_reports/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ 'metadata?': type({}), 'status?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_sources',
    sValidator(
      'query',
      type({
        'journal_entry_id?': 'string.uuid',
        'journal_report_id?': 'string.uuid',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'source_id?': 'string.uuid',
        'source_type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_sources/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ledger_account_balance_monitors',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'ledger_account_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_balance_monitors',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerAccountBalanceMonitorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerAccountBalanceMonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_categories',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerAccountCategoryCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_categories/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerAccountCategoryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    sValidator('param', type({ id: 'string.uuid', sub_category_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    sValidator('param', type({ id: 'string.uuid', sub_category_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    sValidator('param', type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    sValidator('param', type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'ledger_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'settled_ledger_account_id?': 'string.uuid',
        'settlement_entry_direction?': 'string',
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_settlements',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerAccountSettlementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerAccountSettlementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_settlements/:id/ledger_entries',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LedgerAccountSettlementEntriesDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id/ledger_entries',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LedgerAccountSettlementEntriesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_statements',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerAccountStatementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_statements/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'available_balance_amount?': type({
          'eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'not_eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
          'eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'not_eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          '+': 'reject',
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'posted_balance_amount?': type({
          'eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'not_eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          '+': 'reject',
        }),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_accounts',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'balances?': type({
          'as_of_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'as_of_lock_version?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/ledger_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledger_accounts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'amount?': type({
          'eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'as_of_lock_version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
        'ledger_account_lock_version?': type({
          '[string]': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'ledger_account_payout_id?': 'string.uuid',
        'ledger_account_settlement_id?': 'string.uuid',
        'ledger_account_statement_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'order_by?': type({
          'created_at?': "'asc' | 'desc'",
          'effective_at?': "'asc' | 'desc'",
          '+': 'reject',
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'show_balances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'show_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'pending' | 'posted' | 'archived'",
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pending' | 'posted' | 'archived'").array(),
        ),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'show_balances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_entries/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerEntryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transaction_versions',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'ledger_account_statement_id?': 'string.uuid',
        'ledger_transaction_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'version?': type({
          '[string]': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'amount?': type({
          'eq?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'gte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lt?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'lte?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'posted_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'reverses_ledger_transaction_id?': 'string.uuid',
        'status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type("'pending' | 'posted' | 'archived'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'pending' | 'posted' | 'archived'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerTransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ledger_transactions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledger_transactions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerTransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/partial_post',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerTransactionPartialPostCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/reversal',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerTransactionReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id/versions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'created_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'version?': type({
          '[string]': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledgers',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at?': type({
          '[string]': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
        'id[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledgers',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LedgerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ledgers/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/ledgers/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledgers/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', LedgerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'external_id?': 'string',
        'legal_entity_type?': "'business' | 'individual'",
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'show_deleted?': 'string',
        'status?': "'pending' | 'draft' | 'active' | 'suspended' | 'denied'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entities',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/legal_entities/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entity_associations',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', LegalEntityAssociationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/legal_entity_associations/:id',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?':
          "'pending' | 'processable' | 'processing' | 'sent' | 'acknowledged' | 'failed' | 'cancelled'",
        'type?': "'void' | 'stop' | 'issue'",
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_actions',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentActionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_actions/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/payment_actions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PaymentActionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'client_token?': 'string',
        'counterparty_id?': 'string.uuid',
        'originating_account_id?': 'string.uuid',
        'payment_order_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'receiving_account_id?': 'string.uuid',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_flows',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_flows/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentOrderCreateRequestSchema),
    sValidator(
      'form',
      type({
        'accounting?': AccountingSchema,
        'accounting_category_id?': type('string.uuid | null').describe(
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        ),
        'accounting_ledger_class_id?': type('string.uuid | null').describe(
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        ),
        amount: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
          ),
        'charge_bearer?': type("'shared' | 'sender' | 'receiver' | null").describe(
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        ),
        'currency?': CurrencySchema.describe(
          'Defaults to the currency of the originating account.',
        ),
        'description?': type('string | null').describe('An optional description for internal use.'),
        direction: type("'credit' | 'debit'").describe(
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
        ),
        'documents?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(PaymentOrderDocumentCreateRequestSchema).array(),
          )
          .describe(
            "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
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
        'ledger_transaction?': type({
          'description?': type('string | null').describe(
            'An optional description for internal use.',
          ),
          'effective_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
          ),
          'effective_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe(
            'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
          ),
          'external_id?': type('string').describe(
            'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
          ),
          ledger_entries: type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'amount?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe(
                      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                    ),
                  'amount_string?': type('string').describe(
                    'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                  ),
                  'available_balance_amount?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type({
                        '[string]': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                      ),
                  ),
                  direction: type("'credit' | 'debit'").describe(
                    "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                  ),
                  'effective_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                  ),
                  ledger_account_id: type('string.uuid').describe(
                    'The ledger account that this ledger entry is associated with.',
                  ),
                  'lock_version?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    )
                      .or('null')
                      .describe(
                        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                      ),
                  ),
                  'metadata?': type({ '[string]': 'string' }).describe(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  'pending_balance_amount?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type({
                        '[string]': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                      ),
                  ),
                  'posted_balance_amount?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type({
                        '[string]': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                      ),
                  ),
                  'show_resulting_ledger_account_balances?': type('unknown').pipe(
                    (data) => (data === 'null' ? null : data),
                    type(
                      type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                    )
                      .or('null')
                      .describe(
                        'If true, response will include the balance of the associated ledger account for the entry.',
                      ),
                  ),
                }).describe('At least one of "amount" or "amount_string" is required.'),
              ).array(),
            )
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
        }).describe(
          'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
        ),
        'ledger_transaction_id?': type('string.uuid').describe(
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
        ),
        'line_items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'accounting_category_id?': type('string | null').describe(
                  'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                ),
                amount: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                  ),
                'description?': type('string | null').describe(
                  'A free-form description of the line item.',
                ),
                'metadata?': type({ '[string]': 'string' }).describe(
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                ),
              }),
            ).array(),
          )
          .describe('An array of line items that must sum up to the amount of the payment order.'),
        'metadata?': type({ '[string]': 'string' }).describe(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        'nsf_protected?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
          ),
        originating_account_id: type('string.uuid').describe(
          "The ID of one of your organization's internal accounts.",
        ),
        'originating_party_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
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
          'account_details?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                account_number: 'string',
                'account_number_type?':
                  "'arbitrum_address' | 'au_number' | 'avalanche_address' | 'base_address' | 'card_token' | 'clabe' | 'ethereum_address' | 'hk_number' | 'iban' | 'id_number' | 'nz_number' | 'other' | 'polygon_address' | 'sg_number' | 'solana_address'",
              }),
            ).array(),
          ),
          'account_type?': ExternalAccountTypeSchema,
          'contact_details?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ContactDetailCreateRequestSchema).array(),
          ),
          'external_id?': type('string | null').describe(
            'An optional user-defined 180 character unique identifier.',
          ),
          'ledger_account?': type({
            currency: type('string').describe('The currency of the ledger account.'),
            'currency_exponent?': type('unknown').pipe(
              (data) => (data === 'null' ? null : data),
              type(
                type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                }),
              )
                .or('null')
                .describe('The currency exponent of the ledger account.'),
            ),
            'description?': type('string | null').describe(
              'The description of the ledger account.',
            ),
            'external_id?': type('string | null').describe(
              'An optional user-defined 180 character unique identifier.',
            ),
            'ledger_account_category_ids?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]')
              .describe(
                'The array of ledger account category ids that this ledger account should be a child of.',
              ),
            ledger_id: type('string.uuid').describe(
              'The id of the ledger that this account belongs to.',
            ),
            'ledgerable_id?': type('string.uuid').describe(
              'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
            ),
            'ledgerable_type?': type(
              "'external_account' | 'internal_account' | 'virtual_account'",
            ).describe(
              'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
            ),
            'metadata?': type({ '[string]': 'string' }).describe(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            name: type('string').describe('The name of the ledger account.'),
            normal_balance: type("'credit' | 'debit'").describe(
              'The normal balance of the ledger account.',
            ),
          }).describe(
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
          'routing_details?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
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
          ),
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
        'send_remittance_advice?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
            ),
        ),
        'statement_descriptor?': type('string | null').describe(
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        ),
        'subtype?': PaymentOrderSubtypeSchema,
        'transaction_monitoring_enabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'A flag that determines whether a payment order should go through transaction monitoring.',
          ),
        type: PaymentOrderTypeSchema,
        'ultimate_originating_account_id?': type('string.uuid').describe(
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
        ),
        'ultimate_originating_party_address?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'country?': type('string').describe('Country code conforms to [ISO 3166-1 alpha-2]'),
              'line1?': 'string',
              'line2?': 'string',
              'locality?': type('string').describe(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
              'postal_code?': type('string').describe('The postal code of the address.'),
              'region?': type('string').describe(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            }),
          )
            .or('null')
            .describe('Address of the ultimate originator of the payment order.'),
        ),
        'ultimate_originating_party_identifier?': type('string | null').describe(
          'Identifier of the ultimate originator of the payment order.',
        ),
        'ultimate_originating_party_name?': type('string | null').describe(
          'Name of the ultimate originator of the payment order.',
        ),
        'ultimate_receiving_party_identifier?': type('string | null').describe(
          'Identifier of the ultimate funds recipient.',
        ),
        'ultimate_receiving_party_name?': type('string | null').describe(
          'Name of the ultimate funds recipient.',
        ),
        'vendor_attributes?': type('unknown').describe(
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/create_async',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', PaymentOrderAsyncCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_orders/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/payment_orders/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', PaymentOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals',
    sValidator('param', type({ payment_order_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/:payment_order_id/reversals',
    sValidator(
      'param',
      type({
        payment_order_id: type('string.uuid').describe(
          'The id of the payment order being reversed.',
        ),
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals/:reversal_id',
    sValidator('param', type({ payment_order_id: 'string.uuid', reversal_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_references',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reference_number?': 'string',
        'referenceable_id?': 'string.uuid',
        'referenceable_type?':
          "'payment_order' | 'return' | 'reversal' | 'incoming_payment_detail' | 'transaction'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_references/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/ping', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/returns',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'internal_account_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'returnable_id?': 'string.uuid',
        'returnable_type?': "'incoming_payment_detail' | 'payment_order' | 'return' | 'reversal'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/returns',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', ReturnCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/returns/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/simulations/cases/:id/resolve',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', CaseResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/simulations/incoming_payment_details/create_async',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', IncomingPaymentDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/legal_entities/:id/update_status',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', LegalEntityUpdateStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'id?': type({ '[string]': 'string.uuid' }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transaction_id?': 'string.uuid',
        'type?': "'originating' | 'receiving' | null",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transaction_line_items',
    sValidator('json', TransactionLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transaction_line_items/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    sValidator(
      'query',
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
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'posted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'vendor_id?': 'string',
        'virtual_account_id?': 'string.uuid',
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transactions',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', TransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transactions/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/transactions/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/transactions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', TransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:transaction_id/line_items',
    sValidator('param', type({ transaction_id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': "'originating' | 'receiving' | null",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/validations/routing_numbers',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_account_settings',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'external_id?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/virtual_account_settings',
    sValidator('json', VirtualAccountSettingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_accounts',
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'counterparty_id?': 'string.uuid',
        'external_id?': 'string',
        'internal_account_id?': 'string.uuid',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'metadata?': type({ '[string]': 'string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/virtual_accounts',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', VirtualAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/virtual_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/virtual_accounts/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/virtual_accounts/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', VirtualAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details',
    sValidator('param', type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/account_details',
    sValidator('param', type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', AccountDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details/:id',
    sValidator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/account_details/:id',
    sValidator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details',
    sValidator('param', type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/routing_details',
    sValidator('param', type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', RoutingDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details/:id',
    sValidator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/routing_details/:id',
    sValidator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents',
    sValidator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      }),
    ),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'document_type?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:documentable_type/:documentable_id/documents',
    sValidator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      }),
    ),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('form', LegacyDocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id',
    sValidator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
        id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id/download',
    sValidator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
        id: 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items',
    sValidator(
      'param',
      type({
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    ),
    sValidator(
      'query',
      type({
        'after_cursor?': 'string | null',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    ),
    sValidator('json', LineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
