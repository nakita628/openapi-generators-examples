import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/account_collection_flows',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', AccountCollectionFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account_collection_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/account_collection_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', AccountCollectionFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests',
    sValidator(
      'query',
      z.object({
        action_type: z.enum(['create', 'update', 'delete']).exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resource_type: z
          .enum([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
          ])
          .exactOptional(),
        status: z.enum(['pending', 'processing', 'completed']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk_requests',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', BulkRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk_requests/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/bulk_results',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity_id: z.uuid().exactOptional(),
        entity_type: z
          .enum([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
            'bulk_error',
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        request_id: z.uuid().exactOptional(),
        request_type: z.literal('bulk_request').exactOptional(),
        status: z.enum(['pending', 'successful', 'failed']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk_results/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cases',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['open', 'resolved']).exactOptional(),
        subject_id: z.uuid().exactOptional(),
        subject_type: z.literal('legal_entity').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/cases/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/connection_legal_entities',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        connection_id: z.uuid().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['completed', 'denied', 'failed', 'processing', 'suspended'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connection_legal_entities',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ConnectionLegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connection_legal_entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ConnectionLegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connections',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        vendor_customer_id: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/counterparties',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        email: z.email().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CounterpartyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/counterparties/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/counterparties/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/counterparties/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CounterpartyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties/:id/collect_account',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CounterpartyCollectAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        documentable_id: z.uuid().exactOptional(),
        documentable_type: z
          .enum([
            'connection',
            'counterparty',
            'expected_payment',
            'identification',
            'incoming_payment_detail',
            'internal_account',
            'legal_entity',
            'payment_order',
            'return',
            'transaction',
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('form', DocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/documents/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/api/documents/:id/download', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/embeddable_flows',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        template: z
          .enum(['legal_entity_onboarding', 'account_collection', 'payment'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/embeddable_flows',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EmbeddableFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/embeddable_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', EmbeddableFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        entity_id: z.uuid().exactOptional(),
        event_name: z.string().exactOptional(),
        event_time_end: z.iso.datetime({ offset: true }).exactOptional(),
        event_time_start: z.iso.datetime({ offset: true }).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resource: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/events/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/expected_payments',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['archived', 'partially_reconciled', 'reconciled', 'unreconciled'])
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        updated_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/expected_payments',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ExpectedPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/expected_payments/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/expected_payments/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/expected_payments/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ExpectedPaymentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        party_name: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ExternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/external_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/external_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/external_accounts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ExternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/complete_verification',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ExternalAccountCompleteVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/verify',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ExternalAccountVerifyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        base_currency: z.string().exactOptional(),
        effective_at_end: z.iso.date().exactOptional(),
        effective_at_start: z.iso.date().exactOptional(),
        expires_at: z.iso.datetime({ offset: true }).exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        target_currency: z.string().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/foreign_exchange_quotes',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ForeignExchangeQuoteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/holds',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['active', 'resolved']).nullable().exactOptional(),
        target_id: z.uuid().nullable().exactOptional(),
        target_type: z.literal('payment_order').nullable().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/holds',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator(
      'json',
      z.object({
        metadata: z
          .record(z.string(), z.string())
          .nullable()
          .meta({ description: 'Additional metadata for the hold' })
          .exactOptional(),
        reason: z
          .string()
          .nullable()
          .meta({ description: 'The reason for the hold' })
          .exactOptional(),
        status: z.literal('active').meta({ description: 'The status of the hold' }),
        target_id: z.uuid().meta({ description: 'The ID of the target to hold' }),
        target_type: z.literal('payment_order').meta({ description: 'The type of target to hold' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/holds/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/holds/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({
        resolution: z
          .string()
          .nullable()
          .meta({ description: 'The resolution of the hold' })
          .exactOptional(),
        status: z.literal('resolved').meta({ description: 'The new status of the hold' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identifications',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', StandaloneIdentificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/identifications/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/identifications/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IdentificationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['completed', 'failed', 'held', 'pending', 'returned']).exactOptional(),
        subtype: z.string().exactOptional(),
        type: z
          .enum([
            'ach',
            'au_becs',
            'bacs',
            'book',
            'check',
            'eft',
            'neft',
            'nz_becs',
            'rtp',
            'sepa',
            'stablecoin',
            'wire',
            'zengin',
          ])
          .exactOptional(),
        virtual_account_id: z.uuid().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/incoming_payment_details/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', IncomingPaymentDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        currency: CurrencySchema.exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_id: z.uuid().exactOptional(),
        payment_direction: z.enum(['credit', 'debit']).exactOptional(),
        payment_type: z
          .enum([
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
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed'])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', InternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/internal_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/internal_accounts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', InternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:id/request_closure',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    sValidator('param', z.object({ id: z.string(), internal_account_id: z.string() })),
    sValidator('json', AccountCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    sValidator('param', z.object({ internal_account_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date: z.iso.date().exactOptional(),
        balance_report_type: z
          .enum(['intraday', 'other', 'previous_day', 'real_time'])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    sValidator('param', z.object({ internal_account_id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', BalanceReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    sValidator(
      'param',
      z.object({ id: z.union([z.uuid(), z.literal('latest')]), internal_account_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    sValidator('param', z.object({ id: z.uuid(), internal_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_end: z.iso.datetime({ offset: true }).exactOptional(),
        created_at_start: z.iso.datetime({ offset: true }).exactOptional(),
        due_date_end: z.iso.date().exactOptional(),
        due_date_start: z.iso.date().exactOptional(),
        expected_payment_id: z.uuid().exactOptional(),
        number: z.string().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        payment_order_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided'])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', InvoiceCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/invoices/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/invoices/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', InvoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/invoices/:id/payment_orders/:payment_order_id',
    sValidator('param', z.object({ id: z.string(), payment_order_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items',
    sValidator('param', z.object({ invoice_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices/:invoice_id/invoice_line_items',
    sValidator('param', z.object({ invoice_id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', InvoiceLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', z.object({ id: z.uuid(), invoice_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', z.object({ id: z.uuid(), invoice_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    sValidator('param', z.object({ id: z.uuid(), invoice_id: z.uuid() })),
    sValidator('json', InvoiceLineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_entries',
    sValidator(
      'query',
      z.object({
        journal_report_id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_entries/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/journal_reports',
    sValidator(
      'query',
      z.object({ status: z.enum(['draft', 'published', 'ready']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_reports/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/journal_reports/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ metadata: z.object({}).exactOptional(), status: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_sources',
    sValidator(
      'query',
      z.object({
        journal_entry_id: z.uuid().exactOptional(),
        journal_report_id: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        source_id: z.uuid().exactOptional(),
        source_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/journal_sources/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ledger_account_balance_monitors',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_balance_monitors',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerAccountBalanceMonitorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_balance_monitors/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerAccountBalanceMonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        balances: z
          .strictObject({ effective_at: z.iso.datetime({ offset: true }).exactOptional() })
          .exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        parent_ledger_account_category_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'name[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_categories',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerAccountCategoryCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_categories/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerAccountCategoryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    sValidator('param', z.object({ id: z.uuid(), sub_category_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    sValidator('param', z.object({ id: z.uuid(), sub_category_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    sValidator('param', z.object({ id: z.uuid(), ledger_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    sValidator('param', z.object({ id: z.uuid(), ledger_account_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        settled_ledger_account_id: z.uuid().exactOptional(),
        settlement_entry_direction: z.string().exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_settlements',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerAccountSettlementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerAccountSettlementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_settlements/:id/ledger_entries',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LedgerAccountSettlementEntriesDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id/ledger_entries',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LedgerAccountSettlementEntriesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_statements',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerAccountStatementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_statements/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        available_balance_amount: z
          .strictObject({
            eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            not_eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        currency: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        normal_balance: z.enum(['credit', 'debit']).exactOptional(),
        pending_balance_amount: z
          .strictObject({
            eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            not_eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted_balance_amount: z
          .strictObject({
            eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            not_eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'name[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_accounts',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        balances: z
          .strictObject({
            as_of_date: z.iso.date().exactOptional(),
            as_of_lock_version: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            effective_at: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_lower_bound: z.iso.datetime({ offset: true }).exactOptional(),
            effective_at_upper_bound: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/ledger_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledger_accounts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .object({
            eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        as_of_lock_version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        effective_date: z.record(z.string(), z.iso.date()).exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_account_lock_version: z
          .record(
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          )
          .exactOptional(),
        ledger_account_payout_id: z.uuid().exactOptional(),
        ledger_account_settlement_id: z.uuid().exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        order_by: z
          .strictObject({
            created_at: z.enum(['asc', 'desc']).exactOptional(),
            effective_at: z.enum(['asc', 'desc']).exactOptional(),
          })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_balances: z.stringbool().exactOptional(),
        show_deleted: z.stringbool().exactOptional(),
        status: z.enum(['pending', 'posted', 'archived']).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['pending', 'posted', 'archived'])),
          )
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ show_balances: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_entries/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerEntryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transaction_versions',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        ledger_account_statement_id: z.uuid().exactOptional(),
        ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        version: z
          .record(
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        amount: z
          .object({
            eq: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            gte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lt: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
            lte: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        effective_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        effective_date: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        external_id: z.string().exactOptional(),
        ledger_account_category_id: z.uuid().exactOptional(),
        ledger_account_id: z.uuid().exactOptional(),
        ledger_account_settlement_id: z.uuid().exactOptional(),
        ledger_id: z.uuid().exactOptional(),
        ledgerable_id: z.uuid().exactOptional(),
        ledgerable_type: z
          .enum([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ])
          .exactOptional(),
        order_by: z
          .strictObject({
            created_at: z.enum(['asc', 'desc']).exactOptional(),
            effective_at: z.enum(['asc', 'desc']).exactOptional(),
          })
          .exactOptional(),
        partially_posts_ledger_transaction_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        reverses_ledger_transaction_id: z.uuid().exactOptional(),
        status: z
          .union([
            z.enum(['pending', 'posted', 'archived']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['pending', 'posted', 'archived'])),
            ),
          ])
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerTransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ledger_transactions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledger_transactions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerTransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/partial_post',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerTransactionPartialPostCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/reversal',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerTransactionReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id/versions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        version: z
          .record(
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          )
          .exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledgers',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        updated_at: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
        'id[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledgers',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LedgerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ledgers/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/ledgers/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/ledgers/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LedgerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        legal_entity_type: z.enum(['business', 'individual']).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        show_deleted: z.string().exactOptional(),
        status: z.enum(['pending', 'draft', 'active', 'suspended', 'denied']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entities',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/legal_entities/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entity_associations',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', LegalEntityAssociationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/legal_entity_associations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions',
    sValidator(
      'query',
      z.object({
        actionable_id: z.uuid().exactOptional(),
        actionable_type: z.string().exactOptional(),
        after_cursor: z.string().nullable().exactOptional(),
        created_at: z
          .object({
            eq: z.iso.datetime({ offset: true }).exactOptional(),
            gt: z.iso.datetime({ offset: true }).exactOptional(),
            gte: z.iso.datetime({ offset: true }).exactOptional(),
            lt: z.iso.datetime({ offset: true }).exactOptional(),
            lte: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .enum([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ])
          .exactOptional(),
        type: z.enum(['void', 'stop', 'issue']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_actions',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentActionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_actions/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/payment_actions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PaymentActionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        client_token: z.string().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        payment_order_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        receiving_account_id: z.uuid().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_flows',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_flows/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        created_at_end: z.iso.date().exactOptional(),
        created_at_start: z.iso.date().exactOptional(),
        direction: z.enum(['credit', 'debit']).exactOptional(),
        effective_date_end: z.iso.date().exactOptional(),
        effective_date_start: z.iso.date().exactOptional(),
        external_id: z.string().exactOptional(),
        originating_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        priority: z.enum(['high', 'normal']).exactOptional(),
        process_after_end: z.iso.datetime({ offset: true }).exactOptional(),
        process_after_start: z.iso.datetime({ offset: true }).exactOptional(),
        reference_number: z.string().exactOptional(),
        status: z
          .enum([
            'approved',
            'cancelled',
            'completed',
            'denied',
            'failed',
            'held',
            'needs_approval',
            'pending',
            'processing',
            'returned',
            'reversed',
            'sent',
            'stopped',
          ])
          .exactOptional(),
        transaction_id: z.uuid().exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentOrderCreateRequestSchema),
    sValidator(
      'form',
      z.object({
        accounting: AccountingSchema.exactOptional(),
        accounting_category_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
            deprecated: true,
          })
          .exactOptional(),
        accounting_ledger_class_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
            deprecated: true,
          })
          .exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
          }),
        charge_bearer: z
          .enum(['shared', 'sender', 'receiver'])
          .nullable()
          .meta({
            description:
              'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
          })
          .exactOptional(),
        currency: CurrencySchema.meta({
          description: 'Defaults to the currency of the originating account.',
        }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'An optional description for internal use.' })
          .exactOptional(),
        direction: z
          .enum(['credit', 'debit'])
          .meta({
            description:
              "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
          }),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PaymentOrderDocumentCreateRequestSchema),
          )
          .meta({
            description:
              "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
          })
          .exactOptional(),
        effective_date: z.iso
          .date()
          .meta({
            description:
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
          })
          .exactOptional(),
        end_to_end_id: z
          .string()
          .nullable()
          .meta({
            description:
              'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
          })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'RFP payments require an expires_at. This value must be past the effective_date.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'An optional user-defined 180 character unique identifier.' })
          .exactOptional(),
        fallback_type: z
          .literal('ach')
          .meta({
            description:
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
          })
          .exactOptional(),
        foreign_exchange_contract: z
          .string()
          .nullable()
          .meta({
            description:
              'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
          })
          .exactOptional(),
        foreign_exchange_indicator: z
          .enum(['fixed_to_variable', 'variable_to_fixed'])
          .nullable()
          .meta({
            description:
              'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
          })
          .exactOptional(),
        ledger_transaction: z
          .object({
            description: z
              .string()
              .nullable()
              .meta({ description: 'An optional description for internal use.' })
              .exactOptional(),
            effective_at: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
              })
              .exactOptional(),
            effective_date: z.iso
              .date()
              .meta({
                description:
                  'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
              })
              .exactOptional(),
            external_id: z
              .string()
              .meta({
                description:
                  'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
              })
              .exactOptional(),
            ledger_entries: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .object({
                      amount: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .meta({
                          description:
                            "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                        })
                        .exactOptional(),
                      amount_string: z
                        .string()
                        .meta({
                          description:
                            'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                        })
                        .exactOptional(),
                      available_balance_amount: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .record(
                              z.string(),
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            )
                            .nullable()
                            .meta({
                              description:
                                'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            }),
                        )
                        .exactOptional(),
                      direction: z
                        .enum(['credit', 'debit'])
                        .meta({
                          description:
                            "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                        }),
                      effective_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                        })
                        .exactOptional(),
                      ledger_account_id: z
                        .uuid()
                        .meta({
                          description:
                            'The ledger account that this ledger entry is associated with.',
                        }),
                      lock_version: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable()
                            .meta({
                              description:
                                'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                            }),
                        )
                        .exactOptional(),
                      metadata: z
                        .record(z.string(), z.string())
                        .meta({
                          description:
                            'Additional data represented as key-value pairs. Both the key and value must be strings.',
                          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                        })
                        .exactOptional(),
                      pending_balance_amount: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .record(
                              z.string(),
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            )
                            .nullable()
                            .meta({
                              description:
                                'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            }),
                        )
                        .exactOptional(),
                      posted_balance_amount: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .record(
                              z.string(),
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                            )
                            .nullable()
                            .meta({
                              description:
                                'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            }),
                        )
                        .exactOptional(),
                      show_resulting_ledger_account_balances: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .stringbool()
                            .nullable()
                            .meta({
                              description:
                                'If true, response will include the balance of the associated ledger account for the entry.',
                            }),
                        )
                        .exactOptional(),
                    })
                    .meta({
                      description: 'At least one of "amount" or "amount_string" is required.',
                    }),
                ),
              )
              .meta({ description: 'An array of ledger entry objects.' }),
            ledgerable_id: z
              .uuid()
              .meta({
                description:
                  'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
              })
              .exactOptional(),
            ledgerable_type: z
              .enum([
                'expected_payment',
                'incoming_payment_detail',
                'payment_order',
                'return',
                'reversal',
              ])
              .meta({
                description:
                  'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            status: z
              .enum(['archived', 'pending', 'posted'])
              .meta({ description: 'To post a ledger transaction at creation, use `posted`.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
          })
          .exactOptional(),
        ledger_transaction_id: z
          .uuid()
          .meta({
            description:
              'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
          })
          .exactOptional(),
        line_items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                accounting_category_id: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                  })
                  .exactOptional(),
                amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                  }),
                description: z
                  .string()
                  .nullable()
                  .meta({ description: 'A free-form description of the line item.' })
                  .exactOptional(),
                metadata: z
                  .record(z.string(), z.string())
                  .meta({
                    description:
                      'Additional data represented as key-value pairs. Both the key and value must be strings.',
                    examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({
            description:
              'An array of line items that must sum up to the amount of the payment order.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          })
          .exactOptional(),
        nsf_protected: z
          .stringbool()
          .meta({
            description:
              'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
          })
          .exactOptional(),
        originating_account_id: z
          .uuid()
          .meta({ description: "The ID of one of your organization's internal accounts." }),
        originating_party_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                country: z
                  .string()
                  .nullable()
                  .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
                  .exactOptional(),
                line1: z.string().nullable().exactOptional(),
                line2: z.string().nullable().exactOptional(),
                locality: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  })
                  .exactOptional(),
                postal_code: z
                  .string()
                  .nullable()
                  .meta({ description: 'The postal code of the address.' })
                  .exactOptional(),
                region: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({
                description:
                  'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
              }),
          )
          .exactOptional(),
        originating_party_name: z
          .string()
          .nullable()
          .meta({
            description:
              "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
          })
          .exactOptional(),
        originating_secondary_party_name: z
          .string()
          .max(35)
          .nullable()
          .meta({
            description:
              "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
          })
          .exactOptional(),
        priority: z
          .enum(['high', 'normal'])
          .meta({
            description:
              'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
          })
          .exactOptional(),
        process_after: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
          })
          .exactOptional(),
        purpose: z
          .string()
          .nullable()
          .meta({
            description:
              'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
          })
          .exactOptional(),
        receiving_account: z
          .object({
            account_details: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    account_number: z.string(),
                    account_number_type: z
                      .enum([
                        'arbitrum_address',
                        'au_number',
                        'avalanche_address',
                        'base_address',
                        'card_token',
                        'clabe',
                        'ethereum_address',
                        'hk_number',
                        'iban',
                        'id_number',
                        'nz_number',
                        'other',
                        'polygon_address',
                        'sg_number',
                        'solana_address',
                      ])
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            account_type: ExternalAccountTypeSchema.exactOptional(),
            contact_details: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ContactDetailCreateRequestSchema),
              )
              .exactOptional(),
            external_id: z
              .string()
              .nullable()
              .meta({ description: 'An optional user-defined 180 character unique identifier.' })
              .exactOptional(),
            ledger_account: z
              .object({
                currency: z.string().meta({ description: 'The currency of the ledger account.' }),
                currency_exponent: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The currency exponent of the ledger account.' }),
                  )
                  .exactOptional(),
                description: z
                  .string()
                  .nullable()
                  .meta({ description: 'The description of the ledger account.' })
                  .exactOptional(),
                external_id: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'An optional user-defined 180 character unique identifier.',
                  })
                  .exactOptional(),
                ledger_account_category_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.uuid()),
                  )
                  .meta({
                    description:
                      'The array of ledger account category ids that this ledger account should be a child of.',
                  })
                  .exactOptional(),
                ledger_id: z
                  .uuid()
                  .meta({ description: 'The id of the ledger that this account belongs to.' }),
                ledgerable_id: z
                  .uuid()
                  .meta({
                    description:
                      'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
                  })
                  .exactOptional(),
                ledgerable_type: z
                  .enum(['external_account', 'internal_account', 'virtual_account'])
                  .meta({
                    description:
                      'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
                  })
                  .exactOptional(),
                metadata: z
                  .record(z.string(), z.string())
                  .meta({
                    description:
                      'Additional data represented as key-value pairs. Both the key and value must be strings.',
                    examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of the ledger account.' }),
                normal_balance: z
                  .enum(['credit', 'debit'])
                  .meta({ description: 'The normal balance of the ledger account.' }),
              })
              .meta({
                description:
                  'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
              })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              })
              .exactOptional(),
            party_address: AddressRequestSchema.meta({
              description: 'Required if receiving wire payments.',
            }).exactOptional(),
            party_identifier: z.string().exactOptional(),
            party_name: z
              .string()
              .meta({
                description:
                  "If this value isn't provided, it will be inherited from the counterparty's name.",
              })
              .exactOptional(),
            party_type: z
              .enum(['business', 'individual'])
              .nullable()
              .meta({ description: 'Either `individual` or `business`.' })
              .exactOptional(),
            plaid_processor_token: z
              .string()
              .meta({
                description:
                  "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
              })
              .exactOptional(),
            routing_details: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    payment_type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                    routing_number: z.string(),
                    routing_number_type: z.enum([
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
                    ]),
                  }),
                ),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
          })
          .exactOptional(),
        receiving_account_id: z
          .uuid()
          .meta({
            description:
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
          })
          .exactOptional(),
        reconciliation_status: z
          .enum(['unreconciled', 'tentatively_reconciled', 'reconciled'])
          .meta({ description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' })
          .exactOptional(),
        remittance_information: z
          .string()
          .nullable()
          .meta({
            description:
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
          })
          .exactOptional(),
        send_remittance_advice: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
              }),
          )
          .exactOptional(),
        statement_descriptor: z
          .string()
          .nullable()
          .meta({
            description:
              "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
          })
          .exactOptional(),
        subtype: PaymentOrderSubtypeSchema.exactOptional(),
        transaction_monitoring_enabled: z
          .stringbool()
          .meta({
            description:
              'A flag that determines whether a payment order should go through transaction monitoring.',
            deprecated: true,
          })
          .exactOptional(),
        type: PaymentOrderTypeSchema,
        ultimate_originating_account_id: z
          .uuid()
          .meta({
            description:
              'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
          })
          .exactOptional(),
        ultimate_originating_party_address: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({
                country: z
                  .string()
                  .meta({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' })
                  .exactOptional(),
                line1: z.string().exactOptional(),
                line2: z.string().exactOptional(),
                locality: z
                  .string()
                  .meta({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  })
                  .exactOptional(),
                postal_code: z
                  .string()
                  .meta({ description: 'The postal code of the address.' })
                  .exactOptional(),
                region: z
                  .string()
                  .meta({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Address of the ultimate originator of the payment order.' }),
          )
          .exactOptional(),
        ultimate_originating_party_identifier: z
          .string()
          .nullable()
          .meta({ description: 'Identifier of the ultimate originator of the payment order.' })
          .exactOptional(),
        ultimate_originating_party_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of the ultimate originator of the payment order.' })
          .exactOptional(),
        ultimate_receiving_party_identifier: z
          .string()
          .nullable()
          .meta({ description: 'Identifier of the ultimate funds recipient.' })
          .exactOptional(),
        ultimate_receiving_party_name: z
          .string()
          .nullable()
          .meta({ description: 'Name of the ultimate funds recipient.' })
          .exactOptional(),
        vendor_attributes: z
          .any()
          .meta({
            description:
              'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/create_async',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', PaymentOrderAsyncCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_orders/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/payment_orders/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', PaymentOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals',
    sValidator('param', z.object({ payment_order_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/:payment_order_id/reversals',
    sValidator(
      'param',
      z.object({
        payment_order_id: z
          .uuid()
          .meta({ description: 'The id of the payment order being reversed.' }),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals/:reversal_id',
    sValidator('param', z.object({ payment_order_id: z.uuid(), reversal_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_references',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        reference_number: z.string().exactOptional(),
        referenceable_id: z.uuid().exactOptional(),
        referenceable_type: z
          .enum(['payment_order', 'return', 'reversal', 'incoming_payment_detail', 'transaction'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/payment_references/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/api/ping', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/returns',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        returnable_id: z.uuid().exactOptional(),
        returnable_type: z
          .enum(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/returns',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', ReturnCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/returns/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/simulations/cases/:id/resolve',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CaseResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/simulations/incoming_payment_details/create_async',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', IncomingPaymentDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/legal_entities/:id/update_status',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LegalEntityUpdateStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        id: z.record(z.string(), z.uuid()).exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        transaction_id: z.uuid().exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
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
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transaction_line_items/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        as_of_date_end: z.iso.date().exactOptional(),
        as_of_date_start: z.iso.date().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        description: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        payment_type: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        posted: z.stringbool().exactOptional(),
        vendor_id: z.string().exactOptional(),
        virtual_account_id: z.uuid().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transactions',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', TransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/transactions/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/transactions/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/transactions/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', TransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:transaction_id/line_items',
    sValidator('param', z.object({ transaction_id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z.enum(['originating', 'receiving']).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/validations/routing_numbers',
    sValidator(
      'query',
      z.object({
        routing_number: z.string(),
        routing_number_type: z.enum([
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
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_account_settings',
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        external_id: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        counterparty_id: z.uuid().exactOptional(),
        external_id: z.string().exactOptional(),
        internal_account_id: z.uuid().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/virtual_accounts',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', VirtualAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/virtual_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/virtual_accounts/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/virtual_accounts/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', VirtualAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details',
    sValidator('param', z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/account_details',
    sValidator(
      'param',
      z.object({ account_id: z.uuid(), accounts_type: z.literal('external_accounts') }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', AccountDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details/:id',
    sValidator(
      'param',
      z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/account_details/:id',
    sValidator(
      'param',
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details',
    sValidator('param', z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema })),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/routing_details',
    sValidator(
      'param',
      z.object({ account_id: z.uuid(), accounts_type: z.literal('external_accounts') }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', RoutingDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details/:id',
    sValidator(
      'param',
      z.object({ account_id: z.uuid(), accounts_type: AccountsTypeSchema, id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/routing_details/:id',
    sValidator(
      'param',
      z.object({
        account_id: z.uuid(),
        accounts_type: z.literal('external_accounts'),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents',
    sValidator(
      'param',
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        document_type: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:documentable_type/:documentable_id/documents',
    sValidator(
      'param',
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
      }),
    ),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('form', LegacyDocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id',
    sValidator(
      'param',
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id/download',
    sValidator(
      'param',
      z.object({
        documentable_id: z.uuid(),
        documentable_type: z.enum([
          'connections',
          'counterparties',
          'expected_payments',
          'identifications',
          'incoming_payment_details',
          'internal_accounts',
          'legal_entities',
          'payment_orders',
          'returns',
          'transactions',
        ]),
        id: z.uuid(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items',
    sValidator(
      'param',
      z.object({
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
      }),
    ),
    sValidator(
      'query',
      z.object({
        after_cursor: z.string().nullable().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    sValidator(
      'param',
      z.object({
        id: z.uuid(),
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    sValidator(
      'param',
      z.object({
        id: z.uuid(),
        itemizable_id: z.uuid(),
        itemizable_type: z.enum(['expected_payments', 'payment_orders']),
      }),
    ),
    sValidator('json', LineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
