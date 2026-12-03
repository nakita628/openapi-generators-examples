import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(AccountCollectionFlowSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          client_token: v.string(),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.string(),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
          content: { 'application/json': { schema: resolver(v.array(BulkRequestSchema)) } },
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
      v.partial(
        v.object({
          action_type: v.picklist(['create', 'update', 'delete']),
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          resource_type: v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
          ]),
          status: v.picklist(['pending', 'processing', 'completed']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(BulkResultSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          entity_type: v.picklist([
            'payment_order',
            'ledger_account',
            'ledger_transaction',
            'expected_payment',
            'transaction',
            'transaction_line_item',
            'bulk_error',
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          request_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          request_type: v.literal('bulk_request'),
          status: v.picklist(['pending', 'successful', 'failed']),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(CaseSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist(['open', 'resolved']),
          subject_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          subject_type: v.literal('legal_entity'),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(ConnectionLegalEntitySchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          connection_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist(['completed', 'denied', 'failed', 'processing', 'suspended']),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(ConnectionSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          vendor_customer_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(CounterpartySchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          email: v.pipe(v.string(), v.email()),
          external_id: v.string(),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
          content: { 'application/json': { schema: resolver(v.array(DocumentSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          documentable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          documentable_type: v.picklist([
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
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(EmbeddableFlowSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.string(),
          template: v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
          content: { 'application/json': { schema: resolver(v.array(EventSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          event_name: v.string(),
          event_time_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          event_time_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          resource: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(ExpectedPaymentSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          external_id: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
          type: v.picklist([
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
          ]),
          updated_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updated_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(ExternalAccountSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_id: v.string(),
          party_name: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
                v.union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
            'application/json': { schema: resolver(v.array(ForeignExchangeQuoteSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          base_currency: v.string(),
          effective_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expires_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          target_currency: v.string(),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(HoldSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.nullable(v.picklist(['active', 'resolved'])),
          target_id: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          target_type: v.nullable(v.literal('payment_order')),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator(
      'json',
      v.object({
        metadata: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.string())),
            v.description('Additional metadata for the hold'),
          ),
        ),
        reason: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The reason for the hold')),
        ),
        status: v.pipe(v.literal('active'), v.description('The status of the hold')),
        target_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the target to hold'),
        ),
        target_type: v.pipe(
          v.literal('payment_order'),
          v.description('The type of target to hold'),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        resolution: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The resolution of the hold')),
        ),
        status: v.pipe(v.literal('resolved'), v.description('The new status of the hold')),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/json': { schema: resolver(v.array(IncomingPaymentDetailSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          as_of_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          as_of_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist(['completed', 'failed', 'held', 'pending', 'returned']),
          subtype: v.string(),
          type: v.picklist([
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
          ]),
          virtual_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(InternalAccountSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          currency: CurrencySchema,
          external_id: v.string(),
          legal_entity_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_direction: v.picklist(['credit', 'debit']),
          payment_type: v.picklist([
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
          ]),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist([
            'active',
            'pending_activation',
            'suspended',
            'pending_closure',
            'closed',
          ]),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator('param', v.object({ id: v.string(), internal_account_id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(BalanceReportSchema)) } },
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
      v.object({
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          as_of_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          balance_report_type: v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.literal('latest'),
        ]),
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        internal_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(InvoiceSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          created_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          due_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          due_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          expected_payment_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          number: v.string(),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_order_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist([
            'draft',
            'paid',
            'partially_paid',
            'payment_pending',
            'unpaid',
            'voided',
          ]),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator('param', v.object({ id: v.string(), payment_order_id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(InvoiceLineItemSchema)) } },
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
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        invoice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        journal_report_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'query',
      v.partial(v.object({ status: v.picklist(['draft', 'published', 'ready']) })),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', v.partial(v.object({ metadata: v.object({}), status: v.string() }))),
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
      v.partial(
        v.object({
          journal_entry_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          journal_report_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          source_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          source_type: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(LedgerAccountBalanceMonitorSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(LedgerAccountCategorySchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          balances: v.partial(
            v.strictObject({
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          currency: v.string(),
          external_id: v.string(),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          parent_ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'name[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          balances: v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sub_category_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sub_category_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ledger_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ledger_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(LedgerAccountSettlementSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          settled_ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          settlement_entry_direction: v.string(),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(LedgerAccountSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          available_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              not_eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          balances: v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_lower_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_upper_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          currency: v.string(),
          external_id: v.string(),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          normal_balance: v.picklist(['credit', 'debit']),
          pending_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              not_eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          posted_balance_amount: v.partial(
            v.strictObject({
              eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              not_eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'name[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          balances: v.partial(
            v.strictObject({
              as_of_date: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              as_of_lock_version: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              effective_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_lower_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              effective_at_upper_bound: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(LedgerEntrySchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          amount: v.partial(
            v.object({
              eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          as_of_lock_version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          direction: v.picklist(['credit', 'debit']),
          effective_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          effective_date: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_lock_version: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          ledger_account_payout_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_settlement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_statement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          order_by: v.partial(
            v.strictObject({
              created_at: v.picklist(['asc', 'desc']),
              effective_at: v.picklist(['asc', 'desc']),
            }),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          show_balances: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          show_deleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          status: v.picklist(['pending', 'posted', 'archived']),
          'status[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'posted', 'archived'])),
          ),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          show_balances: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(LedgerTransactionVersionSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ledger_account_statement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          version: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(LedgerTransactionSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          amount: v.partial(
            v.object({
              eq: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            }),
          ),
          effective_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          effective_date: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          external_id: v.string(),
          ledger_account_category_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_account_settlement_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledger_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledgerable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          ledgerable_type: v.picklist([
            'expected_payment',
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ]),
          order_by: v.partial(
            v.strictObject({
              created_at: v.picklist(['asc', 'desc']),
              effective_at: v.picklist(['asc', 'desc']),
            }),
          ),
          partially_posts_ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          posted_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          reverses_ledger_transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          status: v.union([
            v.picklist(['pending', 'posted', 'archived']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['pending', 'posted', 'archived'])),
            ),
          ]),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(LedgerTransactionVersionSchema)) },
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          created_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          version: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(LedgerSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          updated_at: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'id[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(LegalEntitySchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          external_id: v.string(),
          legal_entity_type: v.picklist(['business', 'individual']),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          show_deleted: v.string(),
          status: v.picklist(['pending', 'draft', 'active', 'suspended', 'denied']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(PaymentActionSchema)) } },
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
      v.partial(
        v.object({
          actionable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          actionable_type: v.string(),
          after_cursor: v.nullable(v.string()),
          created_at: v.partial(
            v.object({
              eq: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              gte: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lt: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              lte: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.picklist([
            'pending',
            'processable',
            'processing',
            'sent',
            'acknowledged',
            'failed',
            'cancelled',
          ]),
          type: v.picklist(['void', 'stop', 'issue']),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(PaymentFlowSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          client_token: v.string(),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_order_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          receiving_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          status: v.string(),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
          content: { 'application/json': { schema: resolver(v.array(PaymentOrderSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          created_at_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          direction: v.picklist(['credit', 'debit']),
          effective_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          external_id: v.string(),
          originating_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          priority: v.picklist(['high', 'normal']),
          process_after_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          process_after_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          reference_number: v.string(),
          status: v.picklist([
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
          ]),
          transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          type: v.picklist([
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
          ]),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', PaymentOrderCreateRequestSchema),
    validator(
      'form',
      v.object({
        accounting: v.optional(AccountingSchema),
        accounting_category_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        accounting_ledger_class_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        amount: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
            v.description(
              'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            CurrencySchema,
            v.description('Defaults to the currency of the originating account.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional description for internal use.'),
          ),
        ),
        direction: v.pipe(
          v.picklist(['credit', 'debit']),
          v.description(
            "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(PaymentOrderDocumentCreateRequestSchema),
            ),
            v.description(
              "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
            ),
          ),
        ),
        effective_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
            ),
          ),
        ),
        end_to_end_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
            ),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'RFP payments require an expires_at. This value must be past the effective_date.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
        ),
        fallback_type: v.optional(
          v.pipe(
            v.literal('ach'),
            v.description(
              'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
            ),
          ),
        ),
        foreign_exchange_contract: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
            ),
          ),
        ),
        foreign_exchange_indicator: v.optional(
          v.pipe(
            v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
            v.description(
              'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
            ),
          ),
        ),
        ledger_transaction: v.optional(
          v.pipe(
            v.object({
              description: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('An optional description for internal use.'),
                ),
              ),
              effective_at: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                  ),
                ),
              ),
              effective_date: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description(
                    'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
                  ),
                ),
              ),
              external_id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
                  ),
                ),
              ),
              ledger_entries: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.object({
                        amount: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            v.description(
                              "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                            ),
                          ),
                        ),
                        amount_string: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                            ),
                          ),
                        ),
                        available_balance_amount: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.record(
                                  v.string(),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                ),
                              ),
                            ),
                            v.description(
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            ),
                          ),
                        ),
                        direction: v.pipe(
                          v.picklist(['credit', 'debit']),
                          v.description(
                            "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                          ),
                        ),
                        effective_at: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                            ),
                          ),
                        ),
                        ledger_account_id: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                          v.description(
                            'The ledger account that this ledger entry is associated with.',
                          ),
                        ),
                        lock_version: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                              ),
                            ),
                            v.description(
                              'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                            ),
                          ),
                        ),
                        metadata: v.optional(
                          v.pipe(
                            v.record(v.string(), v.string()),
                            v.description(
                              'Additional data represented as key-value pairs. Both the key and value must be strings.',
                            ),
                            v.metadata({
                              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                            }),
                          ),
                        ),
                        pending_balance_amount: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.record(
                                  v.string(),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                ),
                              ),
                            ),
                            v.description(
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            ),
                          ),
                        ),
                        posted_balance_amount: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.record(
                                  v.string(),
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                ),
                              ),
                            ),
                            v.description(
                              'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                            ),
                          ),
                        ),
                        show_resulting_ledger_account_balances: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              ),
                            ),
                            v.description(
                              'If true, response will include the balance of the associated ledger account for the entry.',
                            ),
                          ),
                        ),
                      }),
                      v.description('At least one of "amount" or "amount_string" is required.'),
                    ),
                  ),
                ),
                v.description('An array of ledger entry objects.'),
              ),
              ledgerable_id: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
                  ),
                ),
              ),
              ledgerable_type: v.optional(
                v.pipe(
                  v.picklist([
                    'expected_payment',
                    'incoming_payment_detail',
                    'payment_order',
                    'return',
                    'reversal',
                  ]),
                  v.description(
                    'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
                  ),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                ),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist(['archived', 'pending', 'posted']),
                  v.description('To post a ledger transaction at creation, use `posted`.'),
                ),
              ),
            }),
            v.description(
              'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
            ),
          ),
        ),
        ledger_transaction_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
            ),
          ),
        ),
        line_items: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  accounting_category_id: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                      ),
                    ),
                  ),
                  amount: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description(
                      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                    ),
                  ),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('A free-form description of the line item.'),
                    ),
                  ),
                  metadata: v.optional(
                    v.pipe(
                      v.record(v.string(), v.string()),
                      v.description(
                        'Additional data represented as key-value pairs. Both the key and value must be strings.',
                      ),
                      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'An array of line items that must sum up to the amount of the payment order.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
        ),
        nsf_protected: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
            ),
          ),
        ),
        originating_account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The ID of one of your organization's internal accounts."),
        ),
        originating_party_address: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.partial(
                  v.object({
                    country: v.pipe(
                      v.nullable(v.string()),
                      v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                    ),
                    line1: v.nullable(v.string()),
                    line2: v.nullable(v.string()),
                    locality: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                      ),
                    ),
                    postal_code: v.pipe(
                      v.nullable(v.string()),
                      v.description('The postal code of the address.'),
                    ),
                    region: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                      ),
                    ),
                  }),
                ),
              ),
            ),
            v.description(
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
            ),
          ),
        ),
        originating_party_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
            ),
          ),
        ),
        originating_secondary_party_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
            v.description(
              "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.picklist(['high', 'normal']),
            v.description(
              'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
            ),
          ),
        ),
        process_after: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
            ),
          ),
        ),
        purpose: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
            ),
          ),
        ),
        receiving_account: v.optional(
          v.pipe(
            v.partial(
              v.object({
                account_details: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      account_number: v.string(),
                      account_number_type: v.optional(
                        v.picklist([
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
                        ]),
                      ),
                    }),
                  ),
                ),
                account_type: ExternalAccountTypeSchema,
                contact_details: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ContactDetailCreateRequestSchema),
                ),
                external_id: v.pipe(
                  v.nullable(v.string()),
                  v.description('An optional user-defined 180 character unique identifier.'),
                ),
                ledger_account: v.pipe(
                  v.object({
                    currency: v.pipe(
                      v.string(),
                      v.description('The currency of the ledger account.'),
                    ),
                    currency_exponent: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description('The currency exponent of the ledger account.'),
                      ),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The description of the ledger account.'),
                      ),
                    ),
                    external_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('An optional user-defined 180 character unique identifier.'),
                      ),
                    ),
                    ledger_account_category_ids: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                            ),
                          ),
                        ),
                        v.description(
                          'The array of ledger account category ids that this ledger account should be a child of.',
                        ),
                      ),
                    ),
                    ledger_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The id of the ledger that this account belongs to.'),
                    ),
                    ledgerable_id: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
                        ),
                      ),
                    ),
                    ledgerable_type: v.optional(
                      v.pipe(
                        v.picklist(['external_account', 'internal_account', 'virtual_account']),
                        v.description(
                          'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
                        ),
                      ),
                    ),
                    metadata: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description(
                          'Additional data represented as key-value pairs. Both the key and value must be strings.',
                        ),
                        v.metadata({
                          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                        }),
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('The name of the ledger account.')),
                    normal_balance: v.pipe(
                      v.picklist(['credit', 'debit']),
                      v.description('The normal balance of the ledger account.'),
                    ),
                  }),
                  v.description(
                    'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
                  ),
                ),
                metadata: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  ),
                ),
                party_address: v.pipe(
                  AddressRequestSchema,
                  v.description('Required if receiving wire payments.'),
                ),
                party_identifier: v.string(),
                party_name: v.pipe(
                  v.string(),
                  v.description(
                    "If this value isn't provided, it will be inherited from the counterparty's name.",
                  ),
                ),
                party_type: v.pipe(
                  v.nullable(v.picklist(['business', 'individual'])),
                  v.description('Either `individual` or `business`.'),
                ),
                plaid_processor_token: v.pipe(
                  v.string(),
                  v.description(
                    "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
                  ),
                ),
                routing_details: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      payment_type: v.optional(
                        v.picklist([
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
                        ]),
                      ),
                      routing_number: v.string(),
                      routing_number_type: v.picklist([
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
                ),
              }),
            ),
            v.description(
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            ),
          ),
        ),
        receiving_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
            ),
          ),
        ),
        reconciliation_status: v.optional(
          v.pipe(
            v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
            v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
          ),
        ),
        remittance_information: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
            ),
          ),
        ),
        send_remittance_advice: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description(
              'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
            ),
          ),
        ),
        statement_descriptor: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
            ),
          ),
        ),
        subtype: v.optional(PaymentOrderSubtypeSchema),
        transaction_monitoring_enabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'A flag that determines whether a payment order should go through transaction monitoring.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        type: PaymentOrderTypeSchema,
        ultimate_originating_account_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
            ),
          ),
        ),
        ultimate_originating_party_address: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.partial(
                  v.object({
                    country: v.pipe(
                      v.string(),
                      v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                    ),
                    line1: v.string(),
                    line2: v.string(),
                    locality: v.pipe(
                      v.string(),
                      v.description(
                        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                      ),
                    ),
                    postal_code: v.pipe(
                      v.string(),
                      v.description('The postal code of the address.'),
                    ),
                    region: v.pipe(
                      v.string(),
                      v.description(
                        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                      ),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Address of the ultimate originator of the payment order.'),
          ),
        ),
        ultimate_originating_party_identifier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Identifier of the ultimate originator of the payment order.'),
          ),
        ),
        ultimate_originating_party_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the ultimate originator of the payment order.'),
          ),
        ),
        ultimate_receiving_party_identifier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Identifier of the ultimate funds recipient.'),
          ),
        ),
        ultimate_receiving_party_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Name of the ultimate funds recipient.')),
        ),
        vendor_attributes: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
            ),
          ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(ReversalSchema)) } },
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
      v.object({
        payment_order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        payment_order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The id of the payment order being reversed.'),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        payment_order_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reversal_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': { schema: resolver(v.array(PaymentReferenceObjectSchema)) },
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
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ errors: v.array(v.string()) }))),
            },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          reference_number: v.string(),
          referenceable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          referenceable_type: v.picklist([
            'payment_order',
            'return',
            'reversal',
            'incoming_payment_detail',
            'transaction',
          ]),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(ReturnSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          returnable_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          returnable_type: v.picklist([
            'incoming_payment_detail',
            'payment_order',
            'return',
            'reversal',
          ]),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(TransactionLineItemSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          id: v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          transaction_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          type: v.nullable(v.picklist(['originating', 'receiving'])),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(TransactionSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          as_of_date_end: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          as_of_date_start: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          description: v.string(),
          direction: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          payment_type: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          posted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          vendor_id: v.string(),
          virtual_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(TransactionLineItemSchema)) } },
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
      v.object({
        transaction_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.nullable(v.picklist(['originating', 'receiving'])),
        }),
      ),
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
      v.object({
        routing_number: v.string(),
        routing_number_type: v.picklist([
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
            'application/json': { schema: resolver(v.array(VirtualAccountSettingSchema)) },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          external_id: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.array(VirtualAccountSchema)) } },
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
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          counterparty_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          external_id: v.string(),
          internal_account_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          metadata: v.record(v.string(), v.string()),
        }),
      ),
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(AccountDetailSchema)) } },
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(RoutingDetailSchema)) } },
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: AccountsTypeSchema,
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        accounts_type: v.literal('external_accounts'),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(v.array(DocumentSchema)) } },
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
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          document_type: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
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
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
      v.object({
        documentable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentable_type: v.picklist([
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
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
          content: { 'application/json': { schema: resolver(v.array(LineItemSchema)) } },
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
      v.object({
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          after_cursor: v.nullable(v.string()),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
      }),
    ),
    validator('json', LineItemUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
