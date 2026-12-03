import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountCapabilitySchema,
  AccountCapabilityUpdateRequestSchema,
  AccountCollectionFlowSchema,
  AccountCollectionFlowCreateRequestSchema,
  AccountCollectionFlowUpdateRequestSchema,
  AccountDetailSchema,
  AccountDetailCreateRequestSchema,
  AccountingSchema,
  AccountsTypeSchema,
  AddressRequestSchema,
  AsyncResponseSchema,
  BalanceReportSchema,
  BalanceReportCreateRequestSchema,
  BulkRequestSchema,
  BulkRequestCreateRequestSchema,
  BulkResultSchema,
  CaseSchema,
  CaseResolveRequestSchema,
  ConnectionSchema,
  ConnectionLegalEntitySchema,
  ConnectionLegalEntityCreateRequestSchema,
  ConnectionLegalEntityUpdateRequestSchema,
  ContactDetailCreateRequestSchema,
  CounterpartySchema,
  CounterpartyCollectAccountRequestSchema,
  CounterpartyCollectAccountResponseSchema,
  CounterpartyCreateRequestSchema,
  CounterpartyUpdateRequestSchema,
  CurrencySchema,
  DocumentSchema,
  DocumentCreateRequestSchema,
  EmbeddableFlowSchema,
  EmbeddableFlowCreateRequestSchema,
  EmbeddableFlowUpdateRequestSchema,
  ErrorMessageSchema,
  EventSchema,
  ExpectedPaymentSchema,
  ExpectedPaymentCreateRequestSchema,
  ExpectedPaymentUpdateRequestSchema,
  ExternalAccountSchema,
  ExternalAccountCompleteVerificationRequestSchema,
  ExternalAccountCreateRequestSchema,
  ExternalAccountTypeSchema,
  ExternalAccountUpdateRequestSchema,
  ExternalAccountVerificationAttemptSchema,
  ExternalAccountVerifyRequestSchema,
  ForeignExchangeQuoteSchema,
  ForeignExchangeQuoteCreateRequestSchema,
  HoldSchema,
  IdentificationSchema,
  IdentificationUpdateRequestSchema,
  IncomingPaymentDetailSchema,
  IncomingPaymentDetailCreateRequestSchema,
  IncomingPaymentDetailUpdateRequestSchema,
  InternalAccountSchema,
  InternalAccountCreateRequestSchema,
  InternalAccountUpdateRequestSchema,
  InvoiceSchema,
  InvoiceCreateRequestSchema,
  InvoiceLineItemSchema,
  InvoiceLineItemCreateRequestSchema,
  InvoiceLineItemUpdateRequestSchema,
  InvoiceUpdateRequestSchema,
  LedgerSchema,
  LedgerAccountSchema,
  LedgerAccountBalanceMonitorSchema,
  LedgerAccountBalanceMonitorCreateRequestSchema,
  LedgerAccountBalanceMonitorUpdateRequestSchema,
  LedgerAccountCategorySchema,
  LedgerAccountCategoryCreateRequestSchema,
  LedgerAccountCategoryUpdateRequestSchema,
  LedgerAccountCreateRequestSchema,
  LedgerAccountSettlementSchema,
  LedgerAccountSettlementCreateRequestSchema,
  LedgerAccountSettlementEntriesDeleteRequestSchema,
  LedgerAccountSettlementEntriesPatchRequestSchema,
  LedgerAccountSettlementUpdateRequestSchema,
  LedgerAccountStatementSchema,
  LedgerAccountStatementCreateRequestSchema,
  LedgerAccountUpdateRequestSchema,
  LedgerCreateRequestSchema,
  LedgerEntrySchema,
  LedgerEntryUpdateRequestSchema,
  LedgerTransactionSchema,
  LedgerTransactionCreateRequestSchema,
  LedgerTransactionPartialPostCreateRequestSchema,
  LedgerTransactionReversalCreateRequestSchema,
  LedgerTransactionUpdateRequestSchema,
  LedgerTransactionVersionSchema,
  LedgerUpdateRequestSchema,
  LegacyDocumentCreateRequestSchema,
  LegalEntitySchema,
  LegalEntityAssociationSchema,
  LegalEntityAssociationCreateRequestSchema,
  LegalEntityCreateRequestSchema,
  LegalEntityUpdateRequestSchema,
  LegalEntityUpdateStatusRequestSchema,
  LineItemSchema,
  LineItemUpdateRequestSchema,
  PaymentActionSchema,
  PaymentActionCreateRequestSchema,
  PaymentActionUpdateRequestSchema,
  PaymentFlowSchema,
  PaymentFlowCreateRequestSchema,
  PaymentFlowUpdateRequestSchema,
  PaymentOrderSchema,
  PaymentOrderAsyncCreateRequestSchema,
  PaymentOrderCreateRequestSchema,
  PaymentOrderDocumentCreateRequestSchema,
  PaymentOrderSubtypeSchema,
  PaymentOrderTypeSchema,
  PaymentOrderUpdateRequestSchema,
  PaymentReferenceObjectSchema,
  PingResponseSchema,
  ReturnSchema,
  ReturnCreateRequestSchema,
  ReversalSchema,
  ReversalCreateRequestSchema,
  RoutingDetailSchema,
  RoutingDetailCreateRequestSchema,
  RoutingNumberLookupRequestSchema,
  StandaloneIdentificationCreateRequestSchema,
  TransactionSchema,
  TransactionCreateRequestSchema,
  TransactionLineItemSchema,
  TransactionLineItemCreateRequestSchema,
  TransactionUpdateRequestSchema,
  VirtualAccountSchema,
  VirtualAccountCreateRequestSchema,
  VirtualAccountSettingSchema,
  VirtualAccountSettingCreateRequestSchema,
  VirtualAccountUpdateRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/account_collection_flows',
    describeRoute({
      summary: 'list account_collection_flows',
      tags: ['AccountCollectionFlow'],
      operationId: 'listAccountCollectionFlows',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(AccountCollectionFlowSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create account_collection_flow',
      tags: ['AccountCollectionFlow'],
      operationId: 'createAccountCollectionFlow',
      deprecated: true,
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountCollectionFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', AccountCollectionFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/account_collection_flows/:id',
    describeRoute({
      summary: 'get account_collection_flow',
      tags: ['AccountCollectionFlow'],
      operationId: 'getAccountCollectionFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountCollectionFlowSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/account_collection_flows/:id',
    describeRoute({
      summary: 'update account_collection_flow',
      tags: ['AccountCollectionFlow'],
      operationId: 'updateAccountCollectionFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountCollectionFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', AccountCollectionFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests',
    describeRoute({
      summary: 'list bulk_requests',
      tags: ['BulkRequest'],
      operationId: 'listBulkRequests',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(BulkRequestSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create bulk_request',
      tags: ['BulkRequest'],
      operationId: 'createBulkRequest',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(BulkRequestSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', BulkRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_requests/:id',
    describeRoute({
      summary: 'get bulk_request',
      tags: ['BulkRequest'],
      operationId: 'getBulkRequest',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(BulkRequestSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bulk_results',
    describeRoute({
      summary: 'list bulk_results',
      tags: ['BulkResult'],
      operationId: 'listBulkResults',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(BulkResultSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/bulk_results/:id',
    describeRoute({
      summary: 'get bulk_result',
      tags: ['BulkResult'],
      operationId: 'getBulkResult',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(BulkResultSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cases',
    describeRoute({
      summary: 'list cases',
      tags: ['Case'],
      operationId: 'listCases',
      description: 'Get a list of cases.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(CaseSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/cases/:id',
    describeRoute({
      summary: 'get case',
      tags: ['Case'],
      operationId: 'getCase',
      description: 'Get details on a single case.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(CaseSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities',
    describeRoute({
      summary: 'list connection_legal_entities',
      tags: ['ConnectionLegalEntity'],
      operationId: 'listConnectionLegalEntities',
      description: 'Get a list of all connection legal entities.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(ConnectionLegalEntitySchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create connection_legal_entity',
      tags: ['ConnectionLegalEntity'],
      operationId: 'createConnectionLegalEntity',
      description: 'Create a connection legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ConnectionLegalEntitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ConnectionLegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connection_legal_entities/:id',
    describeRoute({
      summary: 'get connection_legal_entity',
      tags: ['ConnectionLegalEntity'],
      operationId: 'getConnectionLegalEntity',
      description: 'Get details on a single connection legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ConnectionLegalEntitySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/connection_legal_entities/:id',
    describeRoute({
      summary: 'update connection_legal_entity',
      tags: ['ConnectionLegalEntity'],
      operationId: 'updateConnectionLegalEntity',
      description: 'Update a connection legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ConnectionLegalEntitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', ConnectionLegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/connections',
    describeRoute({
      summary: 'list connections',
      tags: ['Connection'],
      operationId: 'listConnections',
      description: 'Get a list of all connections.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(ConnectionSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'list counterparties',
      tags: ['Counterparty'],
      operationId: 'listCounterparties',
      description: 'Get a paginated list of all counterparties.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(CounterpartySchema).array()) } },
        },
        '400': { description: 'bad_request' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create counterparty',
      tags: ['Counterparty'],
      operationId: 'createCounterparty',
      description: 'Create a new counterparty.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(CounterpartySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', CounterpartyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/counterparties/:id',
    describeRoute({
      summary: 'show counterparty',
      tags: ['Counterparty'],
      operationId: 'getCounterparty',
      description: 'Get details on a single counterparty.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(CounterpartySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/counterparties/:id',
    describeRoute({
      summary: 'delete counterparty',
      tags: ['Counterparty'],
      operationId: 'deleteCounterparty',
      description: 'Deletes a given counterparty.',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/counterparties/:id',
    describeRoute({
      summary: 'update counterparty',
      tags: ['Counterparty'],
      operationId: 'updateCounterparty',
      description: 'Updates a given counterparty with new information.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(CounterpartySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', CounterpartyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/counterparties/:id/collect_account',
    describeRoute({
      summary: 'collect account details',
      tags: ['Counterparty'],
      operationId: 'collectAccountDetails',
      description: 'Send an email requesting account details.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': { schema: resolver(CounterpartyCollectAccountResponseSchema) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', CounterpartyCollectAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents',
    describeRoute({
      summary: 'list documents',
      tags: ['Document'],
      operationId: 'listDocuments',
      description: 'Get a list of documents.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(DocumentSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create document',
      tags: ['Document'],
      operationId: 'createDocument',
      description: 'Create a document.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(DocumentSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('form', DocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id',
    describeRoute({
      summary: 'get document',
      tags: ['Document'],
      operationId: 'getDocument',
      description: 'Get an existing document.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(DocumentSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/documents/:id/download',
    describeRoute({
      summary: 'download document',
      tags: ['Document'],
      operationId: 'downloadDocument',
      description: 'Download an existing document.',
      security: [{ basic_auth: [] }],
      responses: {
        '302': { description: 'redirect' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows',
    describeRoute({
      summary: 'list embeddable_flows',
      tags: ['EmbeddableFlow'],
      operationId: 'listEmbeddableFlows',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(EmbeddableFlowSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create embeddable_flow',
      tags: ['EmbeddableFlow'],
      operationId: 'createEmbeddableFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(EmbeddableFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', EmbeddableFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/embeddable_flows/:id',
    describeRoute({
      summary: 'get embeddable_flow',
      tags: ['EmbeddableFlow'],
      operationId: 'getEmbeddableFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(EmbeddableFlowSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/embeddable_flows/:id',
    describeRoute({
      summary: 'update embeddable_flow',
      tags: ['EmbeddableFlow'],
      operationId: 'updateEmbeddableFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(EmbeddableFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', EmbeddableFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    describeRoute({
      summary: 'list events',
      tags: ['Event'],
      operationId: 'listEvents',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(EventSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/events/:id',
    describeRoute({
      summary: 'get event',
      tags: ['Event'],
      operationId: 'getEvent',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(EventSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/expected_payments',
    describeRoute({
      summary: 'list expected_payments',
      tags: ['ExpectedPayment'],
      operationId: 'listExpectedPayments',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(ExpectedPaymentSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create expected payment',
      tags: ['ExpectedPayment'],
      operationId: 'createExpectedPayment',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExpectedPaymentSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ExpectedPaymentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/expected_payments/:id',
    describeRoute({
      summary: 'get expected payment',
      tags: ['ExpectedPayment'],
      operationId: 'getExpectedPayment',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExpectedPaymentSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/expected_payments/:id',
    describeRoute({
      summary: 'delete expected payment',
      tags: ['ExpectedPayment'],
      operationId: 'deleteExpectedPayment',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExpectedPaymentSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'parameter_invalid',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/expected_payments/:id',
    describeRoute({
      summary: 'update expected payment',
      tags: ['ExpectedPayment'],
      operationId: 'updateExpectedPayment',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExpectedPaymentSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', ExpectedPaymentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts',
    describeRoute({
      summary: 'list external accounts',
      tags: ['ExternalAccount'],
      operationId: 'listExternalAccounts',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(ExternalAccountSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create external account',
      tags: ['ExternalAccount'],
      operationId: 'createExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ExternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/external_accounts/:id',
    describeRoute({
      summary: 'show external account',
      tags: ['ExternalAccount'],
      operationId: 'getExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/external_accounts/:id',
    describeRoute({
      summary: 'delete external account',
      tags: ['ExternalAccount'],
      operationId: 'deleteExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/external_accounts/:id',
    describeRoute({
      summary: 'update external account',
      tags: ['ExternalAccount'],
      operationId: 'updateExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', ExternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/complete_verification',
    describeRoute({
      summary: 'complete verification of external account',
      tags: ['ExternalAccount'],
      operationId: 'completeVerificationExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ExternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ExternalAccountCompleteVerificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/external_accounts/:id/verify',
    describeRoute({
      summary: 'verify external account',
      tags: ['ExternalAccount'],
      operationId: 'verifyExternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              schema: resolver(
                type(ExternalAccountSchema).or(ExternalAccountVerificationAttemptSchema),
              ),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ExternalAccountVerifyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes',
    describeRoute({
      summary: 'list foreign_exchange_quotes',
      tags: ['ForeignExchangeQuote'],
      operationId: 'listQuotes',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(ForeignExchangeQuoteSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create foreign_exchange_quote',
      tags: ['ForeignExchangeQuote'],
      operationId: 'createQuote',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ForeignExchangeQuoteSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'invalid param',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ForeignExchangeQuoteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/foreign_exchange_quotes/:id',
    describeRoute({
      summary: 'get foreign_exchange_quote',
      tags: ['ForeignExchangeQuote'],
      operationId: 'getQuote',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ForeignExchangeQuoteSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/holds',
    describeRoute({
      summary: 'list holds',
      tags: ['Hold'],
      operationId: 'listHolds',
      description: 'Get a list of holds.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(HoldSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create hold',
      tags: ['Hold'],
      operationId: 'createHold',
      description: 'Create a new hold',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'created',
          content: { 'application/json': { schema: resolver(HoldSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unprocessable entity',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator(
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
  .get(
    '/api/holds/:id',
    describeRoute({
      summary: 'show hold',
      tags: ['Hold'],
      operationId: 'showHold',
      description: 'Get a specific hold',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(HoldSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/holds/:id',
    describeRoute({
      summary: 'update hold',
      tags: ['Hold'],
      operationId: 'updateHold',
      description: 'Update a hold',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(HoldSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unprocessable entity',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'create identification',
      tags: ['Identification'],
      operationId: 'createIdentification',
      description: 'Create an Identification for a Legal Entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(IdentificationSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', StandaloneIdentificationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identifications/:id',
    describeRoute({
      summary: 'get identification',
      tags: ['Identification'],
      operationId: 'getIdentification',
      description: 'Get an existing Identification.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(IdentificationSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identifications/:id',
    describeRoute({
      summary: 'update identification',
      tags: ['Identification'],
      operationId: 'updateIdentification',
      description: 'Update an existing Identification.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(IdentificationSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', IdentificationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/incoming_payment_details',
    describeRoute({
      summary: 'list incoming payment_details',
      tags: ['IncomingPaymentDetail'],
      operationId: 'listIncomingPaymentDetails',
      description: 'Get a list of Incoming Payment Details.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(IncomingPaymentDetailSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'get incoming payment detail',
      tags: ['IncomingPaymentDetail'],
      operationId: 'getIncomingPaymentDetail',
      description: 'Get an existing Incoming Payment Detail.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(IncomingPaymentDetailSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/incoming_payment_details/:id',
    describeRoute({
      summary: 'update incoming payment detail',
      tags: ['IncomingPaymentDetail'],
      operationId: 'updateIncomingPaymentDetail',
      description: 'Update an existing Incoming Payment Detail.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(IncomingPaymentDetailSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', IncomingPaymentDetailUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts',
    describeRoute({
      summary: 'list internal accounts',
      tags: ['InternalAccount'],
      operationId: 'listInternalAccounts',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(InternalAccountSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create internal account',
      tags: ['InternalAccount'],
      operationId: 'createInternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', InternalAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:id',
    describeRoute({
      summary: 'get internal account',
      tags: ['InternalAccount'],
      operationId: 'getInternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InternalAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:id',
    describeRoute({
      summary: 'update internal account',
      tags: ['InternalAccount'],
      operationId: 'updateInternalAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', InternalAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/internal_accounts/:id/request_closure',
    describeRoute({
      summary: 'request closure of internal account',
      tags: ['InternalAccount'],
      operationId: 'requestInternalAccountClosure',
      description:
        'This endpoint has been deprecated. Request closure with PATCH /api/internal_accounts/{id} and status: "pending_closure".',
      deprecated: true,
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InternalAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unprocessable entity',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    describeRoute({
      summary: 'update account_capability',
      tags: ['AccountCapability'],
      operationId: 'updateAccountCapability',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountCapabilitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string', internal_account_id: 'string' })),
    validator('json', AccountCapabilityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    describeRoute({
      summary: 'list balance_reports',
      tags: ['BalanceReport'],
      operationId: 'listBalanceReports',
      description: 'Get all balance reports for a given internal account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(BalanceReportSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ internal_account_id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'create balance reports',
      tags: ['BalanceReport'],
      operationId: 'createBalanceReport',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(BalanceReportSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ internal_account_id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', BalanceReportCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    describeRoute({
      summary: 'get balance_report',
      tags: ['BalanceReport'],
      operationId: 'getBalanceReport',
      description: 'Get a single balance report for a given internal account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(BalanceReportSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: "string.uuid | 'latest'", internal_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    describeRoute({
      summary: 'delete balance_report',
      tags: ['BalanceReport'],
      operationId: 'deleteBalanceReport',
      description: 'Deletes a given balance report.',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'no content' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'not allowed',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', internal_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices',
    describeRoute({
      summary: 'list invoices',
      tags: ['Invoice'],
      operationId: 'listInvoices',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(InvoiceSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create invoice',
      tags: ['Invoice'],
      operationId: 'createInvoice',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', InvoiceCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:id',
    describeRoute({
      summary: 'get invoice',
      tags: ['Invoice'],
      operationId: 'getInvoice',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:id',
    describeRoute({
      summary: 'update invoice',
      tags: ['Invoice'],
      operationId: 'updateInvoice',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', InvoiceUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/invoices/:id/payment_orders/:payment_order_id',
    describeRoute({
      summary: 'add payment_order_id to invoice',
      tags: ['PaymentOrder'],
      operationId: 'addPaymentOrderToInvoice',
      description: 'Add a payment order to an invoice.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'not unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string', payment_order_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items',
    describeRoute({
      summary: 'list invoice_line_items',
      tags: ['InvoiceLineItem'],
      operationId: 'listInvoiceLineItems',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(InvoiceLineItemSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ invoice_id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'create invoice_line_item',
      tags: ['InvoiceLineItem'],
      operationId: 'createInvoiceLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceLineItemSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ invoice_id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', InvoiceLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    describeRoute({
      summary: 'get invoice_line_item',
      tags: ['InvoiceLineItem'],
      operationId: 'getInvoiceLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceLineItemSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    describeRoute({
      summary: 'delete invoice_line_item',
      tags: ['InvoiceLineItem'],
      operationId: 'deleteInvoiceLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceLineItemSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    describeRoute({
      summary: 'update invoice_line_item',
      tags: ['InvoiceLineItem'],
      operationId: 'updateInvoiceLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(InvoiceLineItemSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', invoice_id: 'string.uuid' })),
    validator('json', InvoiceLineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_entries',
    describeRoute({
      summary: 'list journal_entries',
      tags: ['JournalEntry'],
      operationId: 'listJournalEntries',
      description: 'Retrieve a list of journal entries',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - only returns entries for current organization' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'page disabled - returns not found' },
        '422': { description: 'empty journal_report_id - returns validation error' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/journal_entries/:id',
    describeRoute({
      summary: 'show journal_entry',
      tags: ['JournalEntry'],
      operationId: 'getJournalEntry',
      description: 'Retrieve a specific journal entry',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - returns entry with all attributes' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_reports',
    describeRoute({
      summary: 'list journal_reports',
      tags: ['JournalReport'],
      operationId: 'listJournalReports',
      description: 'Retrieve a list of journal reports',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - returns list of journal reports' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('query', type({ 'status?': "'draft' | 'published' | 'ready'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_reports/:id',
    describeRoute({
      summary: 'show journal_report',
      tags: ['JournalReport'],
      operationId: 'getJournalReport',
      description: 'Retrieve a specific journal report',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - returns journal report with empty metadata' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'not found - returns 404 for non-existent journal report' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/journal_reports/:id',
    describeRoute({
      summary: 'update journal_report',
      tags: ['JournalReport'],
      operationId: 'updateJournalReport',
      description: 'Update a journal report',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - updates metadata' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'not found - non-existent journal report' },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': { description: 'validation error - invalid status' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ 'metadata?': type({}), 'status?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/journal_sources',
    describeRoute({
      summary: 'list journal_sources',
      tags: ['JournalSource'],
      operationId: 'listJournalSources',
      description: 'Retrieve a list of journal sources',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - only returns sources for current organization' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/journal_sources/:id',
    describeRoute({
      summary: 'show journal_source',
      tags: ['JournalSource'],
      operationId: 'getJournalSource',
      description: 'Retrieve a specific journal source',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful - returns journal source with all attributes' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors',
    describeRoute({
      summary: 'list ledger_account_balance_monitors',
      tags: ['LedgerAccountBalanceMonitor'],
      operationId: 'listLedgerAccountBalanceMonitors',
      description: 'Get a list of ledger account balance monitors.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': {
              schema: resolver(type(LedgerAccountBalanceMonitorSchema).array()),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger_account_balance_monitor',
      tags: ['LedgerAccountBalanceMonitor'],
      operationId: 'createLedgerAccountBalanceMonitor',
      description: 'Create a ledger account balance monitor.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountBalanceMonitorSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerAccountBalanceMonitorCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_balance_monitors/:id',
    describeRoute({
      summary: 'get ledger_account_balance_monitor',
      tags: ['LedgerAccountBalanceMonitor'],
      operationId: 'getLedgerAccountBalanceMonitor',
      description: 'Get details on a single ledger account balance monitor.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountBalanceMonitorSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_balance_monitors/:id',
    describeRoute({
      summary: 'delete ledger_account_balance_monitor',
      tags: ['LedgerAccountBalanceMonitor'],
      operationId: 'deleteLedgerAccountBalanceMonitor',
      description: 'Delete a ledger account balance monitor.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountBalanceMonitorSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_balance_monitors/:id',
    describeRoute({
      summary: 'update ledger_account_balance_monitor',
      tags: ['LedgerAccountBalanceMonitor'],
      operationId: 'updateLedgerAccountBalanceMonitor',
      description: 'Update a ledger account balance monitor.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountBalanceMonitorSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerAccountBalanceMonitorUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories',
    describeRoute({
      summary: 'list ledger_account_categories',
      tags: ['LedgerAccountCategory'],
      operationId: 'listLedgerAccountCategories',
      description: 'Get a list of ledger account categories.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(LedgerAccountCategorySchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'createLedgerAccountCategory',
      description: 'Create a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountCategorySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerAccountCategoryCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_categories/:id',
    describeRoute({
      summary: 'get ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'getLedgerAccountCategory',
      description: 'Get the details on a single ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountCategorySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'delete ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'deleteLedgerAccountCategory',
      description: 'Delete a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountCategorySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_categories/:id',
    describeRoute({
      summary: 'update ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'updateLedgerAccountCategory',
      description: 'Update the details of a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountCategorySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerAccountCategoryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    describeRoute({
      summary: 'add ledger_account_category to ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'addLedgerAccountCategoryToLedgerAccountCategory',
      description: 'Add a ledger account category to a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', sub_category_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    describeRoute({
      summary: 'delete ledger_account_category from ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'deleteLedgerAccountCategoryFromLedgerAccountCategory',
      description: 'Delete a ledger account category from a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', sub_category_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    describeRoute({
      summary: 'add ledger_account to ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'addLedgerAccountToLedgerAccountCategory',
      description: 'Add a ledger account to a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    describeRoute({
      summary: 'remove ledger_account from ledger_account_category',
      tags: ['LedgerAccountCategory'],
      operationId: 'removeLedgerAccountFromLedgerAccountCategory',
      description: 'Remove a ledger account from a ledger account category.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid', ledger_account_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements',
    describeRoute({
      summary: 'list ledger_account_settlements',
      tags: ['LedgerAccountSettlement'],
      operationId: 'listLedgerAccountSettlements',
      description: 'Get a list of ledger account settlements.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(LedgerAccountSettlementSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger_account_settlement',
      tags: ['LedgerAccountSettlement'],
      operationId: 'createLedgerAccountSettlement',
      description: 'Create a ledger account settlement.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSettlementSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerAccountSettlementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_settlements/:id',
    describeRoute({
      summary: 'get ledger_account_settlement',
      tags: ['LedgerAccountSettlement'],
      operationId: 'getLedgerAccountSettlement',
      description: 'Get details on a single ledger account settlement.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSettlementSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id',
    describeRoute({
      summary: 'update ledger_account_settlement',
      tags: ['LedgerAccountSettlement'],
      operationId: 'updateLedgerAccountSettlement',
      description: 'Update the details of a ledger account settlement.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSettlementSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerAccountSettlementUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledger_account_settlements/:id/ledger_entries',
    describeRoute({
      summary: 'delete ledger_account_settlement_entries',
      tags: ['LedgerAccountSettlement'],
      operationId: 'deleteLedgerAccountSettlementEntries',
      description: 'Remove ledger entries from a draft ledger account settlement.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LedgerAccountSettlementEntriesDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_account_settlements/:id/ledger_entries',
    describeRoute({
      summary: 'patch ledger_account_settlement_entries',
      tags: ['LedgerAccountSettlement'],
      operationId: 'patchLedgerAccountSettlementEntries',
      description: 'Add ledger entries to a draft ledger account settlement.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LedgerAccountSettlementEntriesPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_account_statements',
    describeRoute({
      summary: 'create ledger_account_statement',
      tags: ['LedgerAccountStatement'],
      operationId: 'createLedgerAccountStatement',
      description: 'Create a ledger account statement.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountStatementSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerAccountStatementCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_account_statements/:id',
    describeRoute({
      summary: 'get ledger_account_statement',
      tags: ['LedgerAccountStatement'],
      operationId: 'getLedgerAccountStatement',
      description: 'Get details on a single ledger account statement.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountStatementSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts',
    describeRoute({
      summary: 'list ledger_accounts',
      tags: ['LedgerAccount'],
      operationId: 'listLedgerAccounts',
      description: 'Get a list of ledger accounts.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(LedgerAccountSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger_account',
      tags: ['LedgerAccount'],
      operationId: 'createLedgerAccount',
      description: 'Create a ledger account.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_accounts/:id',
    describeRoute({
      summary: 'get ledger_account',
      tags: ['LedgerAccount'],
      operationId: 'getLedgerAccount',
      description: 'Get details on a single ledger account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/api/ledger_accounts/:id',
    describeRoute({
      summary: 'delete ledger_account',
      tags: ['LedgerAccount'],
      operationId: 'deleteLedgerAccount',
      description: 'Delete a ledger account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_accounts/:id',
    describeRoute({
      summary: 'update ledger_account',
      tags: ['LedgerAccount'],
      operationId: 'updateLedgerAccount',
      description: 'Update the details of a ledger account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_entries',
    describeRoute({
      summary: 'list ledger_entries',
      tags: ['LedgerEntry'],
      operationId: 'listLedgerEntries',
      description: 'Get a list of all ledger entries.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(LedgerEntrySchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'get ledger_entry',
      tags: ['LedgerEntry'],
      operationId: 'getLedgerEntry',
      description: 'Get details on a single ledger entry.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerEntrySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'update ledger_entry',
      tags: ['LedgerEntry'],
      operationId: 'updateLedgerEntry',
      description: 'Update the details of a ledger entry.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerEntrySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerEntryUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transaction_versions',
    describeRoute({
      summary: 'list ledger_transaction_versions',
      tags: ['LedgerTransaction'],
      operationId: 'listLedgerTransactionVersions',
      description: 'Get a list of ledger transaction versions.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(LedgerTransactionVersionSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'list ledger_transactions',
      tags: ['LedgerTransaction'],
      operationId: 'listLedgerTransactions',
      description: 'Get a list of ledger transactions.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(LedgerTransactionSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'parameter invalid',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger_transaction',
      tags: ['LedgerTransaction'],
      operationId: 'createLedgerTransaction',
      description: 'Create a ledger transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerTransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': {
          description: 'too many requests',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerTransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id',
    describeRoute({
      summary: 'get ledger_transaction',
      tags: ['LedgerTransaction'],
      operationId: 'getLedgerTransaction',
      description: 'Get details on a single ledger transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerTransactionSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description:
            'conflict when two ledger transactions in the organization have the same external_id',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledger_transactions/:id',
    describeRoute({
      summary: 'update ledger_transaction',
      tags: ['LedgerTransaction'],
      operationId: 'updateLedgerTransaction',
      description: 'Update the details of a ledger transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerTransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': {
          description: 'too many requests',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerTransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/partial_post',
    describeRoute({
      summary: 'create ledger_transaction partial post',
      tags: ['LedgerTransaction'],
      operationId: 'CreateLedgerTransactionPartialPost',
      description: 'Create a ledger transaction that partially posts another ledger transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerTransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerTransactionPartialPostCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ledger_transactions/:id/reversal',
    describeRoute({
      summary: 'create ledger_transaction reversal',
      tags: ['LedgerTransaction'],
      operationId: 'CreateLedgerTransactionReversal',
      description: 'Create a ledger transaction reversal.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerTransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerTransactionReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledger_transactions/:id/versions',
    describeRoute({
      summary: 'list ledger_transaction versions',
      tags: ['LedgerTransaction'],
      operationId: 'listLedgerTransactionVersionsNested',
      description: 'Get a list of ledger transaction versions.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(LedgerTransactionVersionSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'list ledgers',
      tags: ['Ledger'],
      operationId: 'listLedgers',
      description: 'Get a list of ledgers.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(LedgerSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create ledger',
      tags: ['Ledger'],
      operationId: 'createLedger',
      description: 'Create a ledger.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LedgerCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ledgers/:id',
    describeRoute({
      summary: 'get ledger',
      tags: ['Ledger'],
      operationId: 'getLedger',
      description: 'Get details on a single ledger.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ledgers/:id',
    describeRoute({
      summary: 'delete ledger',
      tags: ['Ledger'],
      operationId: 'deleteLedger',
      description: 'Delete a ledger.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ledgers/:id',
    describeRoute({
      summary: 'update ledger',
      tags: ['Ledger'],
      operationId: 'updateLedger',
      description: 'Update the details of a ledger.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LedgerSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LedgerUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities',
    describeRoute({
      summary: 'list legal_entities',
      tags: ['LegalEntity'],
      operationId: 'listLegalEntities',
      description: 'Get a list of all legal entities.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(LegalEntitySchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create legal_entity',
      tags: ['LegalEntity'],
      operationId: 'createLegalEntity',
      description: 'Create a legal entity. All country fields use ISO 3166-1 alpha-2 (e.g. US).',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LegalEntityCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/legal_entities/:id',
    describeRoute({
      summary: 'get legal_entity',
      tags: ['LegalEntity'],
      operationId: 'getLegalEntity',
      description: 'Get details on a single legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/legal_entities/:id',
    describeRoute({
      summary: 'update legal entity',
      tags: ['LegalEntity'],
      operationId: 'updateLegalEntity',
      description: 'Update a legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LegalEntityUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/legal_entity_associations',
    describeRoute({
      summary: 'create legal_entity_association',
      tags: ['LegalEntityAssociation'],
      operationId: 'createLegalEntityAssociation',
      description: 'Add an associated legal entity to a business legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LegalEntityAssociationSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', LegalEntityAssociationCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/legal_entity_associations/:id',
    describeRoute({
      summary: 'delete legal_entity_association',
      tags: ['LegalEntityAssociation'],
      operationId: 'deleteLegalEntityAssociation',
      description: 'Remove an associated legal entity from a business legal entity.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LegalEntityAssociationSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions',
    describeRoute({
      summary: 'list payment_actions',
      tags: ['PaymentAction'],
      operationId: 'listPaymentActions',
      description: 'Get a list of all payment actions.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(PaymentActionSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create payment_action',
      tags: ['PaymentAction'],
      operationId: 'createPaymentAction',
      description: 'Create a payment action.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentActionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'invalid type',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', PaymentActionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_actions/:id',
    describeRoute({
      summary: 'get payment_action',
      tags: ['PaymentAction'],
      operationId: 'getPaymentAction',
      description: 'Get details on a single payment action.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentActionSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_actions/:id',
    describeRoute({
      summary: 'update payment_action',
      tags: ['PaymentAction'],
      operationId: 'updatePaymentAction',
      description: 'Update a single payment action.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentActionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'missing status',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', PaymentActionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows',
    describeRoute({
      summary: 'list payment_flows',
      tags: ['PaymentFlow'],
      operationId: 'listPaymentFlows',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(PaymentFlowSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create payment_flow',
      tags: ['PaymentFlow'],
      operationId: 'createPaymentFlow',
      deprecated: true,
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', PaymentFlowCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_flows/:id',
    describeRoute({
      summary: 'get payment_flow',
      tags: ['PaymentFlow'],
      operationId: 'getPaymentFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentFlowSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_flows/:id',
    describeRoute({
      summary: 'update payment_flow',
      tags: ['PaymentFlow'],
      operationId: 'updatePaymentFlow',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentFlowSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', PaymentFlowUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders',
    describeRoute({
      summary: 'list payment orders',
      tags: ['PaymentOrder'],
      operationId: 'listPaymentOrders',
      description: 'Get a list of all payment orders',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(PaymentOrderSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create payment order',
      tags: ['PaymentOrder'],
      operationId: 'createPaymentOrder',
      description: 'Create a new Payment Order',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentOrderSchema) } },
        },
        '400': {
          description: 'parameter_invalid',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', PaymentOrderCreateRequestSchema),
    validator(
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
    describeRoute({
      summary: 'create async payment order',
      tags: ['PaymentOrder'],
      operationId: 'createAsyncPaymentOrder',
      description: 'Create a new payment order asynchronously',
      security: [{ basic_auth: [] }],
      responses: {
        '202': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AsyncResponseSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', PaymentOrderAsyncCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:id',
    describeRoute({
      summary: 'get payment order',
      tags: ['PaymentOrder'],
      operationId: 'getPaymentOrder',
      description: 'Get details on a single payment order',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentOrderSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/payment_orders/:id',
    describeRoute({
      summary: 'update payment order',
      tags: ['PaymentOrder'],
      operationId: 'updatePaymentOrder',
      description: 'Update a payment order',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentOrderSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'parameter_invalid',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', PaymentOrderUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals',
    describeRoute({
      summary: 'list reversals',
      tags: ['Reversal'],
      operationId: 'listReversals',
      description: 'Get a list of all reversals of a payment order.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(ReversalSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ payment_order_id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'create reversal',
      tags: ['Reversal'],
      operationId: 'createReversal',
      description: 'Create a reversal for a payment order.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ReversalSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({
        payment_order_id: type('string.uuid').describe(
          'The id of the payment order being reversed.',
        ),
      }),
    ),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ReversalCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals/:reversal_id',
    describeRoute({
      summary: 'show reversal',
      tags: ['Reversal'],
      operationId: 'getReversal',
      description: 'Get details on a single reversal of a payment order.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ReversalSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ payment_order_id: 'string.uuid', reversal_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment_references',
    describeRoute({
      summary: 'list payment_references',
      tags: ['PaymentReference'],
      operationId: 'listPaymentReferences',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(PaymentReferenceObjectSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'validation error',
          content: { 'application/json': { schema: resolver(type({ 'errors?': 'string[]' })) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
  .get(
    '/api/payment_references/:id',
    describeRoute({
      summary: 'get payment_reference',
      tags: ['PaymentReference'],
      operationId: 'getPaymentReference',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PaymentReferenceObjectSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ping',
    describeRoute({
      summary: 'ping api',
      tags: ['Ping'],
      operationId: 'pingAPI',
      description:
        'A test endpoint often used to confirm credentials and headers are being passed in correctly.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(PingResponseSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'unsuccessful' },
        '500': { description: 'internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/returns',
    describeRoute({
      summary: 'list returns',
      tags: ['Return'],
      operationId: 'listReturns',
      description: 'Get a list of returns.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(ReturnSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create return',
      tags: ['Return'],
      operationId: 'createReturn',
      description: 'Create a return.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ReturnSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', ReturnCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/returns/:id',
    describeRoute({
      summary: 'show return',
      tags: ['Return'],
      operationId: 'getReturn',
      description: 'Get a single return.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(ReturnSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/cases/:id/resolve',
    describeRoute({
      summary: 'resolve case simulation',
      tags: ['Case'],
      operationId: 'resolveCaseSimulation',
      description: 'Resolve a simulated compliance case (sandbox only)',
      security: [{ basic_auth: [] }],
      responses: {
        '202': {
          description: 'process started',
          content: { 'application/json': { schema: resolver(CaseSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '405': {
          description: 'not allowed in production',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unprocessable entity',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CaseResolveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/simulations/incoming_payment_details/create_async',
    describeRoute({
      summary: 'create async incoming payment detail',
      tags: ['IncomingPaymentDetail'],
      operationId: 'createAsyncIncomingPaymentDetail',
      description: 'Simulate Incoming Payment Detail',
      security: [{ basic_auth: [] }],
      responses: {
        '202': {
          description:
            'For lockbox check simulations, the incoming payment detail is created asynchronously, so the response echoes the request without an `id`.',
          content: { 'application/json': { schema: resolver(IncomingPaymentDetailSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '405': {
          description: 'not allowed',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', IncomingPaymentDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/simulations/legal_entities/:id/update_status',
    describeRoute({
      summary: 'update legal entity status',
      tags: ['LegalEntity'],
      operationId: 'updateLegalEntityStatus',
      description: 'Update Legal Entity Status (sandbox only)',
      security: [{ basic_auth: [] }],
      responses: {
        '202': {
          description: 'process started',
          content: { 'application/json': { schema: resolver(LegalEntitySchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '405': {
          description: 'not allowed in production',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unprocessable entity',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LegalEntityUpdateStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items',
    describeRoute({
      summary: 'list transaction_line_items',
      tags: ['TransactionLineItem'],
      operationId: 'listTransactionLineItems',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(TransactionLineItemSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create transaction line items',
      tags: ['TransactionLineItem'],
      operationId: 'createTransactionLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(TransactionLineItemSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('json', TransactionLineItemCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transaction_line_items/:id',
    describeRoute({
      summary: 'get transaction line item',
      tags: ['TransactionLineItem'],
      operationId: 'listTransactionLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(TransactionLineItemSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transaction_line_items/:id',
    describeRoute({
      summary: 'delete transaction line item',
      tags: ['TransactionLineItem'],
      operationId: 'deleteTransactionLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions',
    describeRoute({
      summary: 'list transactions',
      tags: ['Transaction'],
      operationId: 'listTransactions',
      description: 'Get a list of all transactions.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(TransactionSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create transaction',
      tags: ['Transaction'],
      operationId: 'createTransaction',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', TransactionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:id',
    describeRoute({
      summary: 'get transaction',
      tags: ['Transaction'],
      operationId: 'getTransaction',
      description: 'Get details on a single transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/transactions/:id',
    describeRoute({
      summary: 'delete transaction',
      tags: ['Transaction'],
      operationId: 'deleteTransaction',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/transactions/:id',
    describeRoute({
      summary: 'update transaction',
      tags: ['Transaction'],
      operationId: 'updateTransaction',
      description: 'Update a single transaction.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', TransactionUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/transactions/:transaction_id/line_items',
    describeRoute({
      summary: 'list transaction_line_items',
      tags: ['TransactionLineItem'],
      operationId: 'listTransactionLineItemsNested',
      description: 'This endpoint has been deprecated in favor of /api/transaction_line_items',
      deprecated: true,
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(TransactionLineItemSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ transaction_id: 'string.uuid' })),
    validator(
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
    describeRoute({
      summary: 'validate routing numbers',
      tags: ['Validation'],
      operationId: 'validateRoutingNumber',
      description:
        'Validates the routing number information supplied without creating a routing detail',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful valid routing number and type',
          content: { 'application/json': { schema: resolver(RoutingNumberLookupRequestSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful with invalid parameter',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'list virtual_account_settings',
      tags: ['VirtualAccountSetting'],
      operationId: 'listVirtualAccountSettings',
      description: 'List virtual account settings.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: {
            'application/json': { schema: resolver(type(VirtualAccountSettingSchema).array()) },
          },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create virtual_account_setting',
      tags: ['VirtualAccountSetting'],
      operationId: 'createVirtualAccountSetting',
      description: 'Create a virtual account setting.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(VirtualAccountSettingSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unauthorized',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('json', VirtualAccountSettingCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_accounts',
    describeRoute({
      summary: 'list virtual_accounts',
      tags: ['VirtualAccount'],
      operationId: 'listVirtualAccounts',
      description: 'Get a list of virtual accounts.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(VirtualAccountSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'create virtual_account',
      tags: ['VirtualAccount'],
      operationId: 'createVirtualAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(VirtualAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unauthorized',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '409': {
          description: 'conflict',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', VirtualAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/virtual_accounts/:id',
    describeRoute({
      summary: 'get virtual_account',
      tags: ['VirtualAccount'],
      operationId: 'getVirtualAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(VirtualAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/virtual_accounts/:id',
    describeRoute({
      summary: 'delete virtual_account',
      tags: ['VirtualAccount'],
      operationId: 'deleteVirtualAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(VirtualAccountSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/virtual_accounts/:id',
    describeRoute({
      summary: 'update virtual_account',
      tags: ['VirtualAccount'],
      operationId: 'updateVirtualAccount',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(VirtualAccountSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', VirtualAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details',
    describeRoute({
      summary: 'list account_details',
      tags: ['AccountDetail'],
      operationId: 'listAccountDetails',
      description: 'Get a list of account details for a single internal or external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(AccountDetailSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })),
    validator(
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
    describeRoute({
      summary: 'create account_detail',
      tags: ['AccountDetail'],
      operationId: 'createAccountDetail',
      description: 'Create an account detail for an external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountDetailSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', AccountDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/account_details/:id',
    describeRoute({
      summary: 'get account_detail',
      tags: ['AccountDetail'],
      operationId: 'getAccountDetail',
      description: 'Get a single account detail for a single internal or external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(AccountDetailSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/account_details/:id',
    describeRoute({
      summary: 'delete account_detail',
      tags: ['AccountDetail'],
      operationId: 'deleteAccountDetail',
      description: 'Delete a single account detail for an external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details',
    describeRoute({
      summary: 'list routing_details',
      tags: ['RoutingDetail'],
      operationId: 'listRoutingDetails',
      description: 'Get a list of routing details for a single internal or external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(RoutingDetailSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema })),
    validator(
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
    describeRoute({
      summary: 'create routing_detail',
      tags: ['RoutingDetail'],
      operationId: 'createRoutingDetail',
      description: 'Create a routing detail for a single external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(RoutingDetailSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', type({ account_id: 'string.uuid', accounts_type: "'external_accounts'" })),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('json', RoutingDetailCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details/:id',
    describeRoute({
      summary: 'get routing_detail',
      tags: ['RoutingDetail'],
      operationId: 'getRoutingDetail',
      description: 'Get a single routing detail for a single internal or external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(RoutingDetailSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: AccountsTypeSchema, id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/:accounts_type/:account_id/routing_details/:id',
    describeRoute({
      summary: 'delete routing_detail',
      tags: ['RoutingDetail'],
      operationId: 'deleteRoutingDetail',
      description: 'Delete a routing detail for a single external account.',
      security: [{ basic_auth: [] }],
      responses: {
        '204': { description: 'successful' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({ account_id: 'string.uuid', accounts_type: "'external_accounts'", id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents',
    describeRoute({
      summary: 'list documents - nested path (legacy)',
      tags: ['Document'],
      operationId: 'listDocumentsNested',
      description: 'Get a list of documents.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(DocumentSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      }),
    ),
    validator(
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
    describeRoute({
      summary: 'create document - nested path (legacy)',
      tags: ['Document'],
      operationId: 'createDocumentNested',
      description: 'Create a document.',
      security: [{ basic_auth: [] }],
      responses: {
        '201': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(DocumentSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({
        documentable_id: 'string.uuid',
        documentable_type:
          "'connections' | 'counterparties' | 'expected_payments' | 'identifications' | 'incoming_payment_details' | 'internal_accounts' | 'legal_entities' | 'payment_orders' | 'returns' | 'transactions'",
      }),
    ),
    validator('header', type({ 'idempotency-key?': 'string' })),
    validator('form', LegacyDocumentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id',
    describeRoute({
      summary: 'get document - nested path (legacy)',
      tags: ['Document'],
      operationId: 'getDocumentNested',
      description: 'Get an existing document.',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(DocumentSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'download document - nested path (legacy)',
      tags: ['Document'],
      operationId: 'downloadDocumentNested',
      description: 'Download an existing document.',
      security: [{ basic_auth: [] }],
      responses: {
        '302': { description: 'redirect' },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'list line items',
      tags: ['LineItem'],
      operationId: 'listLineItems',
      description: 'Get a list of line items',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          headers: {
            'X-After-Cursor': {
              schema: { nullable: true, type: 'string' },
              required: false,
              description:
                'The cursor for the next page. Including this in a call as `after_cursor` will return the next page.',
            },
            'X-Per-Page': {
              schema: { nullable: true, type: 'integer' },
              description: 'The current `per_page`.',
            },
          },
          content: { 'application/json': { schema: resolver(type(LineItemSchema).array()) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    ),
    validator(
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
    describeRoute({
      summary: 'get line item',
      tags: ['LineItem'],
      operationId: 'getLineItem',
      description: 'Get a single line item',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LineItemSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'update line item',
      tags: ['LineItem'],
      operationId: 'updateLineItem',
      security: [{ basic_auth: [] }],
      responses: {
        '200': {
          description: 'successful',
          content: { 'application/json': { schema: resolver(LineItemSchema) } },
        },
        '400': {
          description: 'bad request',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '401': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '403': {
          description: 'forbidden',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '404': {
          description: 'not found',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '415': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '422': {
          description: 'unsuccessful',
          content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      type({
        id: 'string.uuid',
        itemizable_id: 'string.uuid',
        itemizable_type: "'expected_payments' | 'payment_orders'",
      }),
    ),
    validator('json', LineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
