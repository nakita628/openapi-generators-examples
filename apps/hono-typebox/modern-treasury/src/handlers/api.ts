import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        client_token: Type.Optional(Type.String()),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        external_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/account_collection_flows',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', AccountCollectionFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account_collection_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/account_collection_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', AccountCollectionFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests',
    tbValidator(
      'query',
      Type.Object({
        action_type: Type.Optional(
          Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')]),
        ),
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resource_type: Type.Optional(
          Type.Union([
            Type.Literal('payment_order'),
            Type.Literal('ledger_account'),
            Type.Literal('ledger_transaction'),
            Type.Literal('expected_payment'),
            Type.Literal('transaction'),
            Type.Literal('transaction_line_item'),
          ]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('processing'),
            Type.Literal('completed'),
          ]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/bulk_requests',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', BulkRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_results',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        entity_id: Type.Optional(Type.String({ format: 'uuid' })),
        entity_type: Type.Optional(
          Type.Union([
            Type.Literal('payment_order'),
            Type.Literal('ledger_account'),
            Type.Literal('ledger_transaction'),
            Type.Literal('expected_payment'),
            Type.Literal('transaction'),
            Type.Literal('transaction_line_item'),
            Type.Literal('bulk_error'),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        request_id: Type.Optional(Type.String({ format: 'uuid' })),
        request_type: Type.Optional(Type.Literal('bulk_request')),
        status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('successful'), Type.Literal('failed')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/bulk_results/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/cases',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Union([Type.Literal('open'), Type.Literal('resolved')])),
        subject_id: Type.Optional(Type.String({ format: 'uuid' })),
        subject_type: Type.Optional(Type.Literal('legal_entity')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cases/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        connection_id: Type.Optional(Type.String({ format: 'uuid' })),
        legal_entity_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('completed'),
            Type.Literal('denied'),
            Type.Literal('failed'),
            Type.Literal('processing'),
            Type.Literal('suspended'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/connection_legal_entities',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ConnectionLegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connection_legal_entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConnectionLegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connections',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        entity: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        vendor_customer_id: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/counterparties',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_at_lower_bound: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_upper_bound: Type.Optional(Type.String({ format: 'date-time' })),
        email: Type.Optional(Type.String({ format: 'email' })),
        external_id: Type.Optional(Type.String()),
        legal_entity_id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CounterpartyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/counterparties/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/counterparties/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/counterparties/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', CounterpartyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties/:id/collect_account',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CounterpartyCollectAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        documentable_id: Type.Optional(Type.String({ format: 'uuid' })),
        documentable_type: Type.Optional(
          Type.Union([
            Type.Literal('connection'),
            Type.Literal('counterparty'),
            Type.Literal('expected_payment'),
            Type.Literal('identification'),
            Type.Literal('incoming_payment_detail'),
            Type.Literal('internal_account'),
            Type.Literal('legal_entity'),
            Type.Literal('payment_order'),
            Type.Literal('return'),
            Type.Literal('transaction'),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/documents',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('form', DocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id/download',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String()),
        template: Type.Optional(
          Type.Union([
            Type.Literal('legal_entity_onboarding'),
            Type.Literal('account_collection'),
            Type.Literal('payment'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/embeddable_flows',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', EmbeddableFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/embeddable_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', EmbeddableFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        entity_id: Type.Optional(Type.String({ format: 'uuid' })),
        event_name: Type.Optional(Type.String()),
        event_time_end: Type.Optional(Type.String({ format: 'date-time' })),
        event_time_start: Type.Optional(Type.String({ format: 'date-time' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resource: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/expected_payments',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        created_at_lower_bound: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_upper_bound: Type.Optional(Type.String({ format: 'date-time' })),
        direction: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        external_id: Type.Optional(Type.String()),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('archived'),
            Type.Literal('partially_reconciled'),
            Type.Literal('reconciled'),
            Type.Literal('unreconciled'),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ]),
        ),
        updated_at_lower_bound: Type.Optional(Type.String({ format: 'date-time' })),
        updated_at_upper_bound: Type.Optional(Type.String({ format: 'date-time' })),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/expected_payments',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ExpectedPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/expected_payments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/expected_payments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/expected_payments/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ExpectedPaymentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        external_id: Type.Optional(Type.String()),
        party_name: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ExternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/external_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/external_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ExternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/complete_verification',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ExternalAccountCompleteVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/verify',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ExternalAccountVerifyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        base_currency: Type.Optional(Type.String()),
        effective_at_end: Type.Optional(Type.String({ format: 'date' })),
        effective_at_start: Type.Optional(Type.String({ format: 'date' })),
        expires_at: Type.Optional(Type.String({ format: 'date-time' })),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        target_currency: Type.Optional(Type.String()),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/foreign_exchange_quotes',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ForeignExchangeQuoteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/holds',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([Type.Union([Type.Literal('active'), Type.Literal('resolved')]), Type.Null()]),
        ),
        target_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
        target_type: Type.Optional(Type.Union([Type.Literal('payment_order'), Type.Null()])),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/holds',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator(
      'json',
      Type.Object({
        metadata: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.String(), {
              description: 'Additional metadata for the hold',
            }),
            Type.Null(),
          ]),
        ),
        reason: Type.Optional(
          Type.Union([Type.String({ description: 'The reason for the hold' }), Type.Null()]),
        ),
        status: Type.Literal('active', { description: 'The status of the hold' }),
        target_id: Type.String({ format: 'uuid', description: 'The ID of the target to hold' }),
        target_type: Type.Literal('payment_order', { description: 'The type of target to hold' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/holds/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/holds/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        resolution: Type.Optional(
          Type.Union([Type.String({ description: 'The resolution of the hold' }), Type.Null()]),
        ),
        status: Type.Literal('resolved', { description: 'The new status of the hold' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identifications',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', StandaloneIdentificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identifications/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identifications/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', IdentificationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        as_of_date_end: Type.Optional(Type.String({ format: 'date' })),
        as_of_date_start: Type.Optional(Type.String({ format: 'date' })),
        direction: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('held'),
            Type.Literal('pending'),
            Type.Literal('returned'),
          ]),
        ),
        subtype: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('check'),
            Type.Literal('eft'),
            Type.Literal('neft'),
            Type.Literal('nz_becs'),
            Type.Literal('rtp'),
            Type.Literal('sepa'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ]),
        ),
        virtual_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/incoming_payment_details/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', IncomingPaymentDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        currency: Type.Optional(CurrencySchema),
        external_id: Type.Optional(Type.String()),
        legal_entity_id: Type.Optional(Type.String({ format: 'uuid' })),
        payment_direction: Type.Optional(
          Type.Union([Type.Literal('credit'), Type.Literal('debit')]),
        ),
        payment_type: Type.Optional(
          Type.Union([
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('active'),
            Type.Literal('pending_activation'),
            Type.Literal('suspended'),
            Type.Literal('pending_closure'),
            Type.Literal('closed'),
          ]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', InternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:id/request_closure',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    tbValidator('param', Type.Object({ id: Type.String(), internal_account_id: Type.String() })),
    tbValidator('json', AccountCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    tbValidator('param', Type.Object({ internal_account_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        as_of_date: Type.Optional(Type.String({ format: 'date' })),
        balance_report_type: Type.Optional(
          Type.Union([
            Type.Literal('intraday'),
            Type.Literal('other'),
            Type.Literal('previous_day'),
            Type.Literal('real_time'),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    tbValidator('param', Type.Object({ internal_account_id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', BalanceReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.Union([Type.String({ format: 'uuid' }), Type.Literal('latest')]),
        internal_account_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        internal_account_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        created_at_end: Type.Optional(Type.String({ format: 'date-time' })),
        created_at_start: Type.Optional(Type.String({ format: 'date-time' })),
        due_date_end: Type.Optional(Type.String({ format: 'date' })),
        due_date_start: Type.Optional(Type.String({ format: 'date' })),
        expected_payment_id: Type.Optional(Type.String({ format: 'uuid' })),
        number: Type.Optional(Type.String()),
        originating_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        payment_order_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('draft'),
            Type.Literal('paid'),
            Type.Literal('partially_paid'),
            Type.Literal('payment_pending'),
            Type.Literal('unpaid'),
            Type.Literal('voided'),
          ]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', InvoiceCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InvoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/invoices/:id/payment_orders/:payment_order_id',
    tbValidator('param', Type.Object({ id: Type.String(), payment_order_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items',
    tbValidator('param', Type.Object({ invoice_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoices/:invoice_id/invoice_line_items',
    tbValidator('param', Type.Object({ invoice_id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', InvoiceLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        invoice_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        invoice_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        invoice_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', InvoiceLineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_entries',
    tbValidator(
      'query',
      Type.Object({
        journal_report_id: Type.String({ format: 'uuid' }),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_entries/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_reports',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('published'), Type.Literal('ready')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_reports/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/journal_reports/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        metadata: Type.Optional(Type.Object({})),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_sources',
    tbValidator(
      'query',
      Type.Object({
        journal_entry_id: Type.Optional(Type.String({ format: 'uuid' })),
        journal_report_id: Type.Optional(Type.String({ format: 'uuid' })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        source_id: Type.Optional(Type.String({ format: 'uuid' })),
        source_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_sources/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ledger_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'id[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_balance_monitors',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerAccountBalanceMonitorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_balance_monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_balance_monitors/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerAccountBalanceMonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        balances: Type.Optional(
          Type.Object(
            { effective_at: Type.Optional(Type.String({ format: 'date-time' })) },
            { additionalProperties: false },
          ),
        ),
        currency: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        ledger_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_id: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        parent_ledger_account_category_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'id[]': Type.Optional(Type.Array(Type.String())),
        'name[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_categories',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerAccountCategoryCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        balances: Type.Optional(
          Type.Object(
            {
              as_of_date: Type.Optional(Type.String({ format: 'date' })),
              effective_at: Type.Optional(Type.String({ format: 'date-time' })),
            },
            { additionalProperties: false },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_categories/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerAccountCategoryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        sub_category_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        sub_category_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        ledger_account_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        ledger_account_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        ledger_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        settled_ledger_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        settlement_entry_direction: Type.Optional(Type.String()),
        updated_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        'id[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_settlements',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerAccountSettlementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerAccountSettlementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_settlements/:id/ledger_entries',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LedgerAccountSettlementEntriesDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id/ledger_entries',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LedgerAccountSettlementEntriesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_statements',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerAccountStatementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_statements/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        available_balance_amount: Type.Optional(
          Type.Object(
            {
              eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              not_eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        balances: Type.Optional(
          Type.Object(
            {
              as_of_date: Type.Optional(Type.String({ format: 'date' })),
              effective_at: Type.Optional(Type.String({ format: 'date-time' })),
              effective_at_lower_bound: Type.Optional(Type.String({ format: 'date-time' })),
              effective_at_upper_bound: Type.Optional(Type.String({ format: 'date-time' })),
            },
            { additionalProperties: false },
          ),
        ),
        created_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        currency: Type.Optional(Type.String()),
        external_id: Type.Optional(Type.String()),
        ledger_account_category_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_id: Type.Optional(Type.String({ format: 'uuid' })),
        normal_balance: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        pending_balance_amount: Type.Optional(
          Type.Object(
            {
              eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              not_eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted_balance_amount: Type.Optional(
          Type.Object(
            {
              eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              gte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lt: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              lte: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              not_eq: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        updated_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        'id[]': Type.Optional(Type.Array(Type.String())),
        'name[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_accounts',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        balances: Type.Optional(
          Type.Object(
            {
              as_of_date: Type.Optional(Type.String({ format: 'date' })),
              as_of_lock_version: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              effective_at: Type.Optional(Type.String({ format: 'date-time' })),
              effective_at_lower_bound: Type.Optional(Type.String({ format: 'date-time' })),
              effective_at_upper_bound: Type.Optional(Type.String({ format: 'date-time' })),
            },
            { additionalProperties: false },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        amount: Type.Optional(
          Type.Object({
            eq: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            gt: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            gte: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            lt: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            lte: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        as_of_lock_version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        effective_at: Type.Optional(
          Type.Record(Type.String(), Type.String({ format: 'date-time' })),
        ),
        effective_date: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date' }))),
        ledger_account_category_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_lock_version: Type.Optional(
          Type.Record(
            Type.String(),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        ledger_account_payout_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_settlement_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_statement_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        order_by: Type.Optional(
          Type.Object(
            {
              created_at: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
              effective_at: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
            },
            { additionalProperties: false },
          ),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_balances: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        show_deleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('pending'), Type.Literal('posted'), Type.Literal('archived')]),
        ),
        'status[]': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('pending'), Type.Literal('posted'), Type.Literal('archived')]),
          ),
        ),
        updated_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        'id[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        show_balances: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_entries/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerEntryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transaction_versions',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        ledger_account_statement_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(
          Type.Record(
            Type.String(),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        amount: Type.Optional(
          Type.Object({
            eq: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            gt: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            gte: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            lt: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            lte: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          }),
        ),
        effective_at: Type.Optional(
          Type.Record(Type.String(), Type.String({ format: 'date-time' })),
        ),
        effective_date: Type.Optional(
          Type.Record(Type.String(), Type.String({ format: 'date-time' })),
        ),
        external_id: Type.Optional(Type.String()),
        ledger_account_category_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_account_settlement_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledger_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledgerable_id: Type.Optional(Type.String({ format: 'uuid' })),
        ledgerable_type: Type.Optional(
          Type.Union([
            Type.Literal('expected_payment'),
            Type.Literal('incoming_payment_detail'),
            Type.Literal('payment_order'),
            Type.Literal('return'),
            Type.Literal('reversal'),
          ]),
        ),
        order_by: Type.Optional(
          Type.Object(
            {
              created_at: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
              effective_at: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
            },
            { additionalProperties: false },
          ),
        ),
        partially_posts_ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        reverses_ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        status: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('pending'), Type.Literal('posted'), Type.Literal('archived')]),
            Type.Array(
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('posted'),
                Type.Literal('archived'),
              ]),
            ),
          ]),
        ),
        updated_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        'id[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerTransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerTransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/partial_post',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerTransactionPartialPostCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/reversal',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerTransactionReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id/versions',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(
          Type.Record(
            Type.String(),
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        'id[]': Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledgers',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        updated_at: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'date-time' }))),
        'id[]': Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledgers',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LedgerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledgers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledgers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledgers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', LedgerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String()),
        legal_entity_type: Type.Optional(
          Type.Union([Type.Literal('business'), Type.Literal('individual')]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_deleted: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('draft'),
            Type.Literal('active'),
            Type.Literal('suspended'),
            Type.Literal('denied'),
          ]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entities',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/legal_entities/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entity_associations',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', LegalEntityAssociationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/legal_entity_associations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions',
    tbValidator(
      'query',
      Type.Object({
        actionable_id: Type.Optional(Type.String({ format: 'uuid' })),
        actionable_type: Type.Optional(Type.String()),
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        created_at: Type.Optional(
          Type.Object({
            eq: Type.Optional(Type.String({ format: 'date-time' })),
            gt: Type.Optional(Type.String({ format: 'date-time' })),
            gte: Type.Optional(Type.String({ format: 'date-time' })),
            lt: Type.Optional(Type.String({ format: 'date-time' })),
            lte: Type.Optional(Type.String({ format: 'date-time' })),
          }),
        ),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('processable'),
            Type.Literal('processing'),
            Type.Literal('sent'),
            Type.Literal('acknowledged'),
            Type.Literal('failed'),
            Type.Literal('cancelled'),
          ]),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('void'), Type.Literal('stop'), Type.Literal('issue')]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_actions',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentActionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_actions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PaymentActionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        client_token: Type.Optional(Type.String()),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        originating_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        payment_order_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        receiving_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_flows',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_flows/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        created_at_end: Type.Optional(Type.String({ format: 'date' })),
        created_at_start: Type.Optional(Type.String({ format: 'date' })),
        direction: Type.Optional(Type.Union([Type.Literal('credit'), Type.Literal('debit')])),
        effective_date_end: Type.Optional(Type.String({ format: 'date' })),
        effective_date_start: Type.Optional(Type.String({ format: 'date' })),
        external_id: Type.Optional(Type.String()),
        originating_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        priority: Type.Optional(Type.Union([Type.Literal('high'), Type.Literal('normal')])),
        process_after_end: Type.Optional(Type.String({ format: 'date-time' })),
        process_after_start: Type.Optional(Type.String({ format: 'date-time' })),
        reference_number: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('approved'),
            Type.Literal('cancelled'),
            Type.Literal('completed'),
            Type.Literal('denied'),
            Type.Literal('failed'),
            Type.Literal('held'),
            Type.Literal('needs_approval'),
            Type.Literal('pending'),
            Type.Literal('processing'),
            Type.Literal('returned'),
            Type.Literal('reversed'),
            Type.Literal('sent'),
            Type.Literal('stopped'),
          ]),
        ),
        transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        type: Type.Optional(
          Type.Union([
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ]),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentOrderCreateRequestSchema),
    tbValidator(
      'form',
      Type.Object({
        accounting: Type.Optional(AccountingSchema),
        accounting_category_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
        accounting_ledger_class_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
        amount: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        charge_bearer: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')], {
              description:
                'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
            }),
            Type.Null(),
          ]),
        ),
        currency: Type.Optional(CurrencySchema),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'An optional description for internal use.' }),
            Type.Null(),
          ]),
        ),
        direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
        }),
        documents: Type.Optional(
          Type.Array(PaymentOrderDocumentCreateRequestSchema, {
            description:
              "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
          }),
        ),
        effective_date: Type.Optional(
          Type.String({
            format: 'date',
            description:
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
          }),
        ),
        end_to_end_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
            }),
            Type.Null(),
          ]),
        ),
        expires_at: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'RFP payments require an expires_at. This value must be past the effective_date.',
            }),
            Type.Null(),
          ]),
        ),
        external_id: Type.Optional(
          Type.Union([
            Type.String({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
            Type.Null(),
          ]),
        ),
        fallback_type: Type.Optional(
          Type.Literal('ach', {
            description:
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
          }),
        ),
        foreign_exchange_contract: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
            }),
            Type.Null(),
          ]),
        ),
        foreign_exchange_indicator: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('fixed_to_variable'), Type.Literal('variable_to_fixed')], {
              description:
                'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
            }),
            Type.Null(),
          ]),
        ),
        ledger_transaction: Type.Optional(
          Type.Object(
            {
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'An optional description for internal use.' }),
                  Type.Null(),
                ]),
              ),
              effective_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                }),
              ),
              effective_date: Type.Optional(
                Type.String({
                  format: 'date',
                  description:
                    'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
                }),
              ),
              external_id: Type.Optional(
                Type.String({
                  description:
                    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
                }),
              ),
              ledger_entries: Type.Array(
                Type.Object(
                  {
                    amount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    amount_string: Type.Optional(
                      Type.String({
                        description:
                          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                      }),
                    ),
                    available_balance_amount: Type.Optional(
                      Type.Union([
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          {
                            description:
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
                      description:
                        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                    }),
                    effective_at: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                      }),
                    ),
                    ledger_account_id: Type.String({
                      format: 'uuid',
                      description: 'The ledger account that this ledger entry is associated with.',
                    }),
                    lock_version: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    metadata: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description:
                          'Additional data represented as key-value pairs. Both the key and value must be strings.',
                        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                      }),
                    ),
                    pending_balance_amount: Type.Optional(
                      Type.Union([
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          {
                            description:
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    posted_balance_amount: Type.Optional(
                      Type.Union([
                        Type.Record(
                          Type.String(),
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          {
                            description:
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    show_resulting_ledger_account_balances: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'At least one of "amount" or "amount_string" is required.' },
                ),
                { description: 'An array of ledger entry objects.' },
              ),
              ledgerable_id: Type.Optional(
                Type.String({
                  format: 'uuid',
                  description:
                    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
                }),
              ),
              ledgerable_type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('expected_payment'),
                    Type.Literal('incoming_payment_detail'),
                    Type.Literal('payment_order'),
                    Type.Literal('return'),
                    Type.Literal('reversal'),
                  ],
                  {
                    description:
                      'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
                  },
                ),
              ),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
              status: Type.Optional(
                Type.Union(
                  [Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')],
                  { description: 'To post a ledger transaction at creation, use `posted`.' },
                ),
              ),
            },
            {
              description:
                'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
            },
          ),
        ),
        ledger_transaction_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
          }),
        ),
        line_items: Type.Optional(
          Type.Array(
            Type.Object({
              accounting_category_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                  }),
                  Type.Null(),
                ]),
              ),
              amount: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'A free-form description of the line item.' }),
                  Type.Null(),
                ]),
              ),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
            }),
            {
              description:
                'An array of line items that must sum up to the amount of the payment order.',
            },
          ),
        ),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          }),
        ),
        nsf_protected: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        originating_account_id: Type.String({
          format: 'uuid',
          description: "The ID of one of your organization's internal accounts.",
        }),
        originating_party_address: Type.Optional(
          Type.Union([
            Type.Object(
              {
                country: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
                    Type.Null(),
                  ]),
                ),
                line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                locality: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                    }),
                    Type.Null(),
                  ]),
                ),
                postal_code: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'The postal code of the address.' }),
                    Type.Null(),
                  ]),
                ),
                region: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
              },
            ),
            Type.Null(),
          ]),
        ),
        originating_party_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
            }),
            Type.Null(),
          ]),
        ),
        originating_secondary_party_name: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 35,
              description:
                "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
            }),
            Type.Null(),
          ]),
        ),
        priority: Type.Optional(
          Type.Union([Type.Literal('high'), Type.Literal('normal')], {
            description:
              'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
          }),
        ),
        process_after: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
            }),
            Type.Null(),
          ]),
        ),
        purpose: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
            }),
            Type.Null(),
          ]),
        ),
        receiving_account: Type.Optional(
          Type.Object(
            {
              account_details: Type.Optional(
                Type.Array(
                  Type.Object({
                    account_number: Type.String(),
                    account_number_type: Type.Optional(
                      Type.Union([
                        Type.Literal('arbitrum_address'),
                        Type.Literal('au_number'),
                        Type.Literal('avalanche_address'),
                        Type.Literal('base_address'),
                        Type.Literal('card_token'),
                        Type.Literal('clabe'),
                        Type.Literal('ethereum_address'),
                        Type.Literal('hk_number'),
                        Type.Literal('iban'),
                        Type.Literal('id_number'),
                        Type.Literal('nz_number'),
                        Type.Literal('other'),
                        Type.Literal('polygon_address'),
                        Type.Literal('sg_number'),
                        Type.Literal('solana_address'),
                      ]),
                    ),
                  }),
                ),
              ),
              account_type: Type.Optional(ExternalAccountTypeSchema),
              contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
              external_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'An optional user-defined 180 character unique identifier.',
                  }),
                  Type.Null(),
                ]),
              ),
              ledger_account: Type.Optional(
                Type.Object(
                  {
                    currency: Type.String({ description: 'The currency of the ledger account.' }),
                    currency_exponent: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    description: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The description of the ledger account.' }),
                        Type.Null(),
                      ]),
                    ),
                    external_id: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'An optional user-defined 180 character unique identifier.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    ledger_account_category_ids: Type.Optional(
                      Type.Array(Type.String({ format: 'uuid' }), {
                        description:
                          'The array of ledger account category ids that this ledger account should be a child of.',
                      }),
                    ),
                    ledger_id: Type.String({
                      format: 'uuid',
                      description: 'The id of the ledger that this account belongs to.',
                    }),
                    ledgerable_id: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
                      }),
                    ),
                    ledgerable_type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('external_account'),
                          Type.Literal('internal_account'),
                          Type.Literal('virtual_account'),
                        ],
                        {
                          description:
                            'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
                        },
                      ),
                    ),
                    metadata: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description:
                          'Additional data represented as key-value pairs. Both the key and value must be strings.',
                        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                      }),
                    ),
                    name: Type.String({ description: 'The name of the ledger account.' }),
                    normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
                      description: 'The normal balance of the ledger account.',
                    }),
                  },
                  {
                    description:
                      'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
                  },
                ),
              ),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
              name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  }),
                  Type.Null(),
                ]),
              ),
              party_address: Type.Optional(AddressRequestSchema),
              party_identifier: Type.Optional(Type.String()),
              party_name: Type.Optional(
                Type.String({
                  description:
                    "If this value isn't provided, it will be inherited from the counterparty's name.",
                }),
              ),
              party_type: Type.Optional(
                Type.Union([
                  Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                    description: 'Either `individual` or `business`.',
                  }),
                  Type.Null(),
                ]),
              ),
              plaid_processor_token: Type.Optional(
                Type.String({
                  description:
                    "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
                }),
              ),
              routing_details: Type.Optional(
                Type.Array(
                  Type.Object({
                    payment_type: Type.Optional(
                      Type.Union([
                        Type.Literal('ach'),
                        Type.Literal('au_becs'),
                        Type.Literal('bacs'),
                        Type.Literal('book'),
                        Type.Literal('card'),
                        Type.Literal('chats'),
                        Type.Literal('check'),
                        Type.Literal('cross_border'),
                        Type.Literal('dk_nets'),
                        Type.Literal('eft'),
                        Type.Literal('gb_fps'),
                        Type.Literal('masav'),
                        Type.Literal('mx_ccen'),
                        Type.Literal('neft'),
                        Type.Literal('nics'),
                        Type.Literal('nz_becs'),
                        Type.Literal('pl_elixir'),
                        Type.Literal('rtp'),
                        Type.Literal('se_bankgirot'),
                        Type.Literal('sepa'),
                        Type.Literal('sg_giro'),
                        Type.Literal('sic'),
                        Type.Literal('stablecoin'),
                        Type.Literal('wire'),
                        Type.Literal('zengin'),
                      ]),
                    ),
                    routing_number: Type.String(),
                    routing_number_type: Type.Union([
                      Type.Literal('aba'),
                      Type.Literal('au_bsb'),
                      Type.Literal('br_codigo'),
                      Type.Literal('ca_cpa'),
                      Type.Literal('chips'),
                      Type.Literal('cnaps'),
                      Type.Literal('dk_interbank_clearing_code'),
                      Type.Literal('gb_sort_code'),
                      Type.Literal('hk_interbank_clearing_code'),
                      Type.Literal('il_bank_code'),
                      Type.Literal('in_ifsc'),
                      Type.Literal('jp_zengin_code'),
                      Type.Literal('my_branch_code'),
                      Type.Literal('mx_bank_identifier'),
                      Type.Literal('nz_national_clearing_code'),
                      Type.Literal('pl_national_clearing_code'),
                      Type.Literal('se_bankgiro_clearing_code'),
                      Type.Literal('sg_interbank_clearing_code'),
                      Type.Literal('swift'),
                      Type.Literal('vasp'),
                      Type.Literal('za_national_clearing_code'),
                    ]),
                  }),
                ),
              ),
            },
            {
              description:
                'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            },
          ),
        ),
        receiving_account_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
          }),
        ),
        reconciliation_status: Type.Optional(
          Type.Union(
            [
              Type.Literal('unreconciled'),
              Type.Literal('tentatively_reconciled'),
              Type.Literal('reconciled'),
            ],
            { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
          ),
        ),
        remittance_information: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            }),
            Type.Null(),
          ]),
        ),
        send_remittance_advice: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
        statement_descriptor: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
            }),
            Type.Null(),
          ]),
        ),
        subtype: Type.Optional(PaymentOrderSubtypeSchema),
        transaction_monitoring_enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        type: PaymentOrderTypeSchema,
        ultimate_originating_account_id: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
          }),
        ),
        ultimate_originating_party_address: Type.Optional(
          Type.Union([
            Type.Object(
              {
                country: Type.Optional(
                  Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
                ),
                line1: Type.Optional(Type.String()),
                line2: Type.Optional(Type.String()),
                locality: Type.Optional(
                  Type.String({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  }),
                ),
                postal_code: Type.Optional(
                  Type.String({ description: 'The postal code of the address.' }),
                ),
                region: Type.Optional(
                  Type.String({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  }),
                ),
              },
              { description: 'Address of the ultimate originator of the payment order.' },
            ),
            Type.Null(),
          ]),
        ),
        ultimate_originating_party_identifier: Type.Optional(
          Type.Union([
            Type.String({
              description: 'Identifier of the ultimate originator of the payment order.',
            }),
            Type.Null(),
          ]),
        ),
        ultimate_originating_party_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Name of the ultimate originator of the payment order.' }),
            Type.Null(),
          ]),
        ),
        ultimate_receiving_party_identifier: Type.Optional(
          Type.Union([
            Type.String({ description: 'Identifier of the ultimate funds recipient.' }),
            Type.Null(),
          ]),
        ),
        ultimate_receiving_party_name: Type.Optional(
          Type.Union([
            Type.String({ description: 'Name of the ultimate funds recipient.' }),
            Type.Null(),
          ]),
        ),
        vendor_attributes: Type.Optional(
          Type.Any({
            description:
              'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/create_async',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', PaymentOrderAsyncCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_orders/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PaymentOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals',
    tbValidator('param', Type.Object({ payment_order_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment_orders/:payment_order_id/reversals',
    tbValidator(
      'param',
      Type.Object({
        payment_order_id: Type.String({
          format: 'uuid',
          description: 'The id of the payment order being reversed.',
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals/:reversal_id',
    tbValidator(
      'param',
      Type.Object({
        payment_order_id: Type.String({ format: 'uuid' }),
        reversal_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_references',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        reference_number: Type.Optional(Type.String()),
        referenceable_id: Type.Optional(Type.String({ format: 'uuid' })),
        referenceable_type: Type.Optional(
          Type.Union([
            Type.Literal('payment_order'),
            Type.Literal('return'),
            Type.Literal('reversal'),
            Type.Literal('incoming_payment_detail'),
            Type.Literal('transaction'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_references/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/ping', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/returns',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        returnable_id: Type.Optional(Type.String({ format: 'uuid' })),
        returnable_type: Type.Optional(
          Type.Union([
            Type.Literal('incoming_payment_detail'),
            Type.Literal('payment_order'),
            Type.Literal('return'),
            Type.Literal('reversal'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/returns',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', ReturnCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/returns/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/cases/:id/resolve',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', CaseResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/simulations/incoming_payment_details/create_async',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', IncomingPaymentDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/legal_entities/:id/update_status',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', LegalEntityUpdateStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        id: Type.Optional(Type.Record(Type.String(), Type.String({ format: 'uuid' }))),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        type: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('originating'), Type.Literal('receiving')]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transaction_line_items',
    tbValidator('json', TransactionLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transaction_line_items/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        as_of_date_end: Type.Optional(Type.String({ format: 'date' })),
        as_of_date_start: Type.Optional(Type.String({ format: 'date' })),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        description: Type.Optional(Type.String()),
        direction: Type.Optional(Type.String()),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        payment_type: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        posted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        vendor_id: Type.Optional(Type.String()),
        virtual_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/transactions',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', TransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/transactions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:transaction_id/line_items',
    tbValidator('param', Type.Object({ transaction_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('originating'), Type.Literal('receiving')]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/validations/routing_numbers',
    tbValidator(
      'query',
      Type.Object({
        routing_number: Type.String(),
        routing_number_type: Type.Union([
          Type.Literal('aba'),
          Type.Literal('au_bsb'),
          Type.Literal('br_codigo'),
          Type.Literal('ca_cpa'),
          Type.Literal('chips'),
          Type.Literal('cnaps'),
          Type.Literal('dk_interbank_clearing_code'),
          Type.Literal('gb_sort_code'),
          Type.Literal('hk_interbank_clearing_code'),
          Type.Literal('il_bank_code'),
          Type.Literal('in_ifsc'),
          Type.Literal('jp_zengin_code'),
          Type.Literal('mx_bank_identifier'),
          Type.Literal('my_branch_code'),
          Type.Literal('nz_national_clearing_code'),
          Type.Literal('pl_national_clearing_code'),
          Type.Literal('se_bankgiro_clearing_code'),
          Type.Literal('sg_interbank_clearing_code'),
          Type.Literal('swift'),
          Type.Literal('vasp'),
          Type.Literal('za_national_clearing_code'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_account_settings',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        external_id: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/virtual_account_settings',
    tbValidator('json', VirtualAccountSettingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_accounts',
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
        external_id: Type.Optional(Type.String()),
        internal_account_id: Type.Optional(Type.String({ format: 'uuid' })),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/virtual_accounts',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', VirtualAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/virtual_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/virtual_accounts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', VirtualAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: AccountsTypeSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/account_details',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: Type.Literal('external_accounts'),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', AccountDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details/:id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: AccountsTypeSchema,
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/account_details/:id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: Type.Literal('external_accounts'),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: AccountsTypeSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:accounts_type/:account_id/routing_details',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: Type.Literal('external_accounts'),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', RoutingDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details/:id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: AccountsTypeSchema,
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/routing_details/:id',
    tbValidator(
      'param',
      Type.Object({
        account_id: Type.String({ format: 'uuid' }),
        accounts_type: Type.Literal('external_accounts'),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents',
    tbValidator(
      'param',
      Type.Object({
        documentable_id: Type.String({ format: 'uuid' }),
        documentable_type: Type.Union([
          Type.Literal('connections'),
          Type.Literal('counterparties'),
          Type.Literal('expected_payments'),
          Type.Literal('identifications'),
          Type.Literal('incoming_payment_details'),
          Type.Literal('internal_accounts'),
          Type.Literal('legal_entities'),
          Type.Literal('payment_orders'),
          Type.Literal('returns'),
          Type.Literal('transactions'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        document_type: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/:documentable_type/:documentable_id/documents',
    tbValidator(
      'param',
      Type.Object({
        documentable_id: Type.String({ format: 'uuid' }),
        documentable_type: Type.Union([
          Type.Literal('connections'),
          Type.Literal('counterparties'),
          Type.Literal('expected_payments'),
          Type.Literal('identifications'),
          Type.Literal('incoming_payment_details'),
          Type.Literal('internal_accounts'),
          Type.Literal('legal_entities'),
          Type.Literal('payment_orders'),
          Type.Literal('returns'),
          Type.Literal('transactions'),
        ]),
      }),
    ),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('form', LegacyDocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id',
    tbValidator(
      'param',
      Type.Object({
        documentable_id: Type.String({ format: 'uuid' }),
        documentable_type: Type.Union([
          Type.Literal('connections'),
          Type.Literal('counterparties'),
          Type.Literal('expected_payments'),
          Type.Literal('identifications'),
          Type.Literal('incoming_payment_details'),
          Type.Literal('internal_accounts'),
          Type.Literal('legal_entities'),
          Type.Literal('payment_orders'),
          Type.Literal('returns'),
          Type.Literal('transactions'),
        ]),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id/download',
    tbValidator(
      'param',
      Type.Object({
        documentable_id: Type.String({ format: 'uuid' }),
        documentable_type: Type.Union([
          Type.Literal('connections'),
          Type.Literal('counterparties'),
          Type.Literal('expected_payments'),
          Type.Literal('identifications'),
          Type.Literal('incoming_payment_details'),
          Type.Literal('internal_accounts'),
          Type.Literal('legal_entities'),
          Type.Literal('payment_orders'),
          Type.Literal('returns'),
          Type.Literal('transactions'),
        ]),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items',
    tbValidator(
      'param',
      Type.Object({
        itemizable_id: Type.String({ format: 'uuid' }),
        itemizable_type: Type.Union([
          Type.Literal('expected_payments'),
          Type.Literal('payment_orders'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        itemizable_id: Type.String({ format: 'uuid' }),
        itemizable_type: Type.Union([
          Type.Literal('expected_payments'),
          Type.Literal('payment_orders'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        itemizable_id: Type.String({ format: 'uuid' }),
        itemizable_type: Type.Union([
          Type.Literal('expected_payments'),
          Type.Literal('payment_orders'),
        ]),
      }),
    ),
    tbValidator('json', LineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
