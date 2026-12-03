import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountCollectionFlowSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountCollectionFlowSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AccountCollectionFlowCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountCollectionFlowSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountCollectionFlowSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AccountCollectionFlowUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BulkRequestSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkRequestSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(BulkRequestCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkRequestSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BulkResultSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('successful'),
              Type.Literal('failed'),
            ]),
          ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BulkResultSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CaseSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CaseSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConnectionLegalEntitySchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionLegalEntitySchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ConnectionLegalEntityCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionLegalEntitySchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectionLegalEntitySchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ConnectionLegalEntityUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ConnectionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CounterpartySchema))),
            },
          },
        },
        '400': { description: 'bad_request' },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CounterpartySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CounterpartyCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CounterpartySchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CounterpartySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(CounterpartyUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(CounterpartyCollectAccountResponseSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CounterpartyCollectAccountRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('form', toStandardSchemaV1(DocumentCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EmbeddableFlowSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbeddableFlowSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EmbeddableFlowCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbeddableFlowSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbeddableFlowSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(EmbeddableFlowUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(EventSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExpectedPaymentSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpectedPaymentSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ExpectedPaymentCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpectedPaymentSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpectedPaymentSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'parameter_invalid',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpectedPaymentSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(ExpectedPaymentUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExternalAccountSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ExternalAccountCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(ExternalAccountUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ExternalAccountCompleteVerificationRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ExternalAccountVerifyRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ForeignExchangeQuoteSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ForeignExchangeQuoteSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'invalid param',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ForeignExchangeQuoteCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ForeignExchangeQuoteSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(HoldSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            Type.Union([
              Type.Union([Type.Literal('active'), Type.Literal('resolved')]),
              Type.Null(),
            ]),
          ),
          target_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          target_type: Type.Optional(Type.Union([Type.Literal('payment_order'), Type.Null()])),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HoldSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unprocessable entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HoldSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HoldSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unprocessable entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          resolution: Type.Optional(
            Type.Union([Type.String({ description: 'The resolution of the hold' }), Type.Null()]),
          ),
          status: Type.Literal('resolved', { description: 'The new status of the hold' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdentificationSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(StandaloneIdentificationCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdentificationSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IdentificationSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(IdentificationUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IncomingPaymentDetailSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomingPaymentDetailSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomingPaymentDetailSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(IncomingPaymentDetailUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InternalAccountSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InternalAccountCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(InternalAccountUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InternalAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unprocessable entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountCapabilitySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), internal_account_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AccountCapabilityUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(BalanceReportSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ internal_account_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceReportSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ internal_account_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(BalanceReportCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BalanceReportSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String({ format: 'uuid' }), Type.Literal('latest')]),
          internal_account_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'not allowed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          internal_account_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InvoiceSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InvoiceCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InvoiceSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(InvoiceUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'not unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), payment_order_id: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InvoiceLineItemSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ invoice_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceLineItemSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ invoice_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InvoiceLineItemCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceLineItemSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          invoice_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceLineItemSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          invoice_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceLineItemSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          invoice_id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceLineItemUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'page disabled - returns not found' },
        '422': { description: 'empty journal_report_id - returns validation error' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([Type.Literal('draft'), Type.Literal('published'), Type.Literal('ready')]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'not found - returns 404 for non-existent journal report' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'not found - non-existent journal report' },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': { description: 'validation error - invalid status' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          metadata: Type.Optional(Type.Object({})),
          status: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': { description: 'page disabled - returns not found' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerAccountBalanceMonitorSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountBalanceMonitorSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerAccountBalanceMonitorCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountBalanceMonitorSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountBalanceMonitorSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountBalanceMonitorSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerAccountBalanceMonitorUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerAccountCategorySchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountCategorySchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerAccountCategoryCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountCategorySchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountCategorySchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountCategorySchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerAccountCategoryUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          sub_category_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          sub_category_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          ledger_account_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          ledger_account_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerAccountSettlementSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          created_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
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
          updated_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          'id[]': Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountSettlementSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerAccountSettlementCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountSettlementSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountSettlementSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerAccountSettlementUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LedgerAccountSettlementEntriesDeleteRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': { description: 'unsuccessful' },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LedgerAccountSettlementEntriesPatchRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountStatementSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerAccountStatementCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LedgerAccountStatementSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerAccountSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          created_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          currency: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.String()),
          ledger_account_category_id: Type.Optional(Type.String({ format: 'uuid' })),
          ledger_id: Type.Optional(Type.String({ format: 'uuid' })),
          normal_balance: Type.Optional(
            Type.Union([Type.Literal('credit'), Type.Literal('debit')]),
          ),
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
          updated_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          'id[]': Type.Optional(Type.Array(Type.String())),
          'name[]': Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerAccountCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerAccountUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerEntrySchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          effective_date: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date' })),
          ),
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
                effective_at: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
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
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('posted'),
                Type.Literal('archived'),
              ]),
            ),
          ),
          updated_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          'id[]': Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerEntrySchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerEntrySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerEntryUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerTransactionVersionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          created_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerTransactionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'parameter invalid',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
                effective_at: Type.Optional(
                  Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
                ),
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
          posted_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          reverses_ledger_transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
          status: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('pending'),
                Type.Literal('posted'),
                Type.Literal('archived'),
              ]),
              Type.Array(
                Type.Union([
                  Type.Literal('pending'),
                  Type.Literal('posted'),
                  Type.Literal('archived'),
                ]),
              ),
            ]),
          ),
          updated_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          'id[]': Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerTransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'too many requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerTransactionCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerTransactionSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description:
            'conflict when two ledger transactions in the organization have the same external_id',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerTransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': {
          description: 'too many requests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerTransactionUpdateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerTransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerTransactionPartialPostCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LedgerTransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerTransactionReversalCreateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LedgerTransactionVersionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          after_cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          created_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LedgerSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          updated_at: Type.Optional(
            Type.Record(Type.String(), Type.String({ format: 'date-time' })),
          ),
          'id[]': Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LedgerSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LedgerCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LedgerSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LedgerSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LedgerSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LedgerUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LegalEntitySchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalEntitySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LegalEntityCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalEntitySchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalEntitySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LegalEntityUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegalEntityAssociationSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LegalEntityAssociationCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LegalEntityAssociationSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentActionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentActionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'invalid type',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentActionCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentActionSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentActionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'missing status',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PaymentActionUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentFlowSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentFlowSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentFlowCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentFlowSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentFlowSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentFlowUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentOrderSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentOrderSchema)) },
          },
        },
        '400': {
          description: 'parameter_invalid',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentOrderCreateRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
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
              Type.Union(
                [Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')],
                {
                  description:
                    'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
                },
              ),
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
                        description:
                          'The ledger account that this ledger entry is associated with.',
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
                            description:
                              'An optional user-defined 180 character unique identifier.',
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AsyncResponseSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(PaymentOrderAsyncCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentOrderSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentOrderSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'parameter_invalid',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PaymentOrderUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ReversalSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payment_order_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReversalSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payment_order_id: Type.String({
            format: 'uuid',
            description: 'The id of the payment order being reversed.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReversalCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReversalSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payment_order_id: Type.String({ format: 'uuid' }),
          reversal_id: Type.String({ format: 'uuid' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentReferenceObjectSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'validation error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ errors: Type.Optional(Type.Array(Type.String())) }),
                ),
              ),
            },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentReferenceObjectSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PingResponseSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ReturnSchema))) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReturnSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ReturnCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReturnSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CaseSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '405': {
          description: 'not allowed in production',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unprocessable entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CaseResolveRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IncomingPaymentDetailSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '405': {
          description: 'not allowed',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(IncomingPaymentDetailCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LegalEntitySchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '405': {
          description: 'not allowed in production',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unprocessable entity',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LegalEntityUpdateStatusRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionLineItemSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionLineItemSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('json', toStandardSchemaV1(TransactionLineItemCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionLineItemSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TransactionCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(TransactionUpdateRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TransactionLineItemSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ transaction_id: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RoutingNumberLookupRequestSchema)),
            },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful with invalid parameter',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualAccountSettingSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VirtualAccountSettingSchema)),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('json', toStandardSchemaV1(VirtualAccountSettingCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(VirtualAccountSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unauthorized',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '409': {
          description: 'conflict',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(VirtualAccountCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualAccountSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VirtualAccountSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(VirtualAccountUpdateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountDetailSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: AccountsTypeSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountDetailSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: Type.Literal('external_accounts'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AccountDetailCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountDetailSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: AccountsTypeSchema,
          id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: Type.Literal('external_accounts'),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RoutingDetailSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: AccountsTypeSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoutingDetailSchema)) },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: Type.Literal('external_accounts'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RoutingDetailCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoutingDetailSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: AccountsTypeSchema,
          id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Type.String({ format: 'uuid' }),
          accounts_type: Type.Literal('external_accounts'),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DocumentSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    ),
    validator('form', toStandardSchemaV1(LegacyDocumentCreateRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DocumentSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LineItemSchema))),
            },
          },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          itemizable_id: Type.String({ format: 'uuid' }),
          itemizable_type: Type.Union([
            Type.Literal('expected_payments'),
            Type.Literal('payment_orders'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          itemizable_id: Type.String({ format: 'uuid' }),
          itemizable_type: Type.Union([
            Type.Literal('expected_payments'),
            Type.Literal('payment_orders'),
          ]),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LineItemSchema)) } },
        },
        '400': {
          description: 'bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '401': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '403': {
          description: 'forbidden',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '404': {
          description: 'not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '415': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '422': {
          description: 'unsuccessful',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
        },
        '429': { description: 'too many requests' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          itemizable_id: Type.String({ format: 'uuid' }),
          itemizable_type: Type.Union([
            Type.Literal('expected_payments'),
            Type.Literal('payment_orders'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LineItemUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
