import { Elysia, t } from 'elysia'
import {
  AccountCapabilitySchema,
  AccountCapabilityUpdateRequestSchema,
  AccountCollectionFlowSchema,
  AccountCollectionFlowCreateRequestSchema,
  AccountCollectionFlowUpdateRequestSchema,
  AccountDetailSchema,
  AccountDetailCreateRequestSchema,
  AccountingSchema,
  AddressSchema,
  AddressRequestSchema,
  AlertConditionSchema,
  AlertConditionCreateRequestSchema,
  AsyncResponseSchema,
  BalanceSchema,
  BalanceCreateRequestSchema,
  BalanceReportSchema,
  BalanceReportCreateRequestSchema,
  BulkErrorSchema,
  BulkRequestSchema,
  BulkRequestCreateRequestSchema,
  BulkResultSchema,
  CaseSchema,
  CaseResolveRequestSchema,
  ChildLegalEntitySchema,
  ChildLegalEntityCreateSchema,
  ConnectionSchema,
  ConnectionLegalEntitySchema,
  ConnectionLegalEntityCreateRequestSchema,
  ConnectionLegalEntityUpdateRequestSchema,
  ContactDetailSchema,
  ContactDetailCreateRequestSchema,
  CounterpartySchema,
  CounterpartyCollectAccountRequestSchema,
  CounterpartyCollectAccountResponseSchema,
  CounterpartyCreateRequestSchema,
  CounterpartyUpdateRequestSchema,
  CurrencySchema,
  CurrentLedgerAccountBalanceStateSchema,
  DocumentSchema,
  EmbeddableFlowSchema,
  EmbeddableFlowCreateRequestSchema,
  EmbeddableFlowUpdateRequestSchema,
  ErrorMessageSchema,
  EventSchema,
  ExpectedPaymentSchema,
  ExpectedPaymentCreateRequestSchema,
  ExpectedPaymentTypeSchema,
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
  ForeignExchangeRateSchema,
  HoldSchema,
  IdentificationSchema,
  IdentificationCreateRequestSchema,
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
  LedgerBalanceSchema,
  LedgerBalancesSchema,
  LedgerBalancesWithEffectiveAtSchema,
  LedgerCreateRequestSchema,
  LedgerEntrySchema,
  LedgerEntryCreateRequestSchema,
  LedgerEntryOfTransactionVersionSchema,
  LedgerEntryPartialPostCreateRequestSchema,
  LedgerEntryUpdateRequestSchema,
  LedgerTransactionSchema,
  LedgerTransactionCreateRequestSchema,
  LedgerTransactionPartialPostCreateRequestSchema,
  LedgerTransactionReversalCreateRequestSchema,
  LedgerTransactionUpdateRequestSchema,
  LedgerTransactionVersionSchema,
  LedgerUpdateRequestSchema,
  LegalEntitySchema,
  LegalEntityAddressSchema,
  LegalEntityAddressCreateRequestSchema,
  LegalEntityAssociationSchema,
  LegalEntityAssociationCreateRequestSchema,
  LegalEntityAssociationInlineCreateRequestSchema,
  LegalEntityBankSettingSchema,
  LegalEntityCreateRequestSchema,
  LegalEntityIndustryClassificationSchema,
  LegalEntityRegulatorSchema,
  LegalEntityUpdateRequestSchema,
  LegalEntityUpdateStatusRequestSchema,
  LegalEntityWealthEmploymentDetailSchema,
  LineItemSchema,
  LineItemRequestSchema,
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
  PaymentReferenceSchema,
  PaymentReferenceObjectSchema,
  PingResponseSchema,
  ReconciliationRuleVariableSchema,
  RequestedActionSchema,
  ReturnSchema,
  ReturnCreateRequestSchema,
  ReversalSchema,
  ReversalCreateRequestSchema,
  RoutingDetailSchema,
  RoutingDetailCreateRequestSchema,
  RoutingNumberLookupRequestSchema,
  StandaloneIdentificationCreateRequestSchema,
  ThirdPartyVerificationSchema,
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
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountCapability: AccountCapabilitySchema,
    AccountCapabilityUpdateRequest: AccountCapabilityUpdateRequestSchema,
    AccountCollectionFlow: AccountCollectionFlowSchema,
    AccountCollectionFlowCreateRequest: AccountCollectionFlowCreateRequestSchema,
    AccountCollectionFlowUpdateRequest: AccountCollectionFlowUpdateRequestSchema,
    AccountDetail: AccountDetailSchema,
    AccountDetailCreateRequest: AccountDetailCreateRequestSchema,
    Accounting: AccountingSchema,
    Address: AddressSchema,
    AddressRequest: AddressRequestSchema,
    AlertCondition: AlertConditionSchema,
    AlertConditionCreateRequest: AlertConditionCreateRequestSchema,
    AsyncResponse: AsyncResponseSchema,
    Balance: BalanceSchema,
    BalanceCreateRequest: BalanceCreateRequestSchema,
    BalanceReport: BalanceReportSchema,
    BalanceReportCreateRequest: BalanceReportCreateRequestSchema,
    BulkError: BulkErrorSchema,
    BulkRequest: BulkRequestSchema,
    BulkRequestCreateRequest: BulkRequestCreateRequestSchema,
    BulkResult: BulkResultSchema,
    Case: CaseSchema,
    CaseResolveRequest: CaseResolveRequestSchema,
    ChildLegalEntity: ChildLegalEntitySchema,
    ChildLegalEntityCreate: ChildLegalEntityCreateSchema,
    Connection: ConnectionSchema,
    ConnectionLegalEntity: ConnectionLegalEntitySchema,
    ConnectionLegalEntityCreateRequest: ConnectionLegalEntityCreateRequestSchema,
    ConnectionLegalEntityUpdateRequest: ConnectionLegalEntityUpdateRequestSchema,
    ContactDetail: ContactDetailSchema,
    ContactDetailCreateRequest: ContactDetailCreateRequestSchema,
    Counterparty: CounterpartySchema,
    CounterpartyCollectAccountRequest: CounterpartyCollectAccountRequestSchema,
    CounterpartyCollectAccountResponse: CounterpartyCollectAccountResponseSchema,
    CounterpartyCreateRequest: CounterpartyCreateRequestSchema,
    CounterpartyUpdateRequest: CounterpartyUpdateRequestSchema,
    Currency: CurrencySchema,
    CurrentLedgerAccountBalanceState: CurrentLedgerAccountBalanceStateSchema,
    Document: DocumentSchema,
    EmbeddableFlow: EmbeddableFlowSchema,
    EmbeddableFlowCreateRequest: EmbeddableFlowCreateRequestSchema,
    EmbeddableFlowUpdateRequest: EmbeddableFlowUpdateRequestSchema,
    ErrorMessage: ErrorMessageSchema,
    Event: EventSchema,
    ExpectedPayment: ExpectedPaymentSchema,
    ExpectedPaymentCreateRequest: ExpectedPaymentCreateRequestSchema,
    ExpectedPaymentType: ExpectedPaymentTypeSchema,
    ExpectedPaymentUpdateRequest: ExpectedPaymentUpdateRequestSchema,
    ExternalAccount: ExternalAccountSchema,
    ExternalAccountCompleteVerificationRequest: ExternalAccountCompleteVerificationRequestSchema,
    ExternalAccountCreateRequest: ExternalAccountCreateRequestSchema,
    ExternalAccountType: ExternalAccountTypeSchema,
    ExternalAccountUpdateRequest: ExternalAccountUpdateRequestSchema,
    ExternalAccountVerificationAttempt: ExternalAccountVerificationAttemptSchema,
    ExternalAccountVerifyRequest: ExternalAccountVerifyRequestSchema,
    ForeignExchangeQuote: ForeignExchangeQuoteSchema,
    ForeignExchangeQuoteCreateRequest: ForeignExchangeQuoteCreateRequestSchema,
    ForeignExchangeRate: ForeignExchangeRateSchema,
    Hold: HoldSchema,
    Identification: IdentificationSchema,
    IdentificationCreateRequest: IdentificationCreateRequestSchema,
    IdentificationUpdateRequest: IdentificationUpdateRequestSchema,
    IncomingPaymentDetail: IncomingPaymentDetailSchema,
    IncomingPaymentDetailCreateRequest: IncomingPaymentDetailCreateRequestSchema,
    IncomingPaymentDetailUpdateRequest: IncomingPaymentDetailUpdateRequestSchema,
    InternalAccount: InternalAccountSchema,
    InternalAccountCreateRequest: InternalAccountCreateRequestSchema,
    InternalAccountUpdateRequest: InternalAccountUpdateRequestSchema,
    Invoice: InvoiceSchema,
    InvoiceCreateRequest: InvoiceCreateRequestSchema,
    InvoiceLineItem: InvoiceLineItemSchema,
    InvoiceLineItemCreateRequest: InvoiceLineItemCreateRequestSchema,
    InvoiceLineItemUpdateRequest: InvoiceLineItemUpdateRequestSchema,
    InvoiceUpdateRequest: InvoiceUpdateRequestSchema,
    Ledger: LedgerSchema,
    LedgerAccount: LedgerAccountSchema,
    LedgerAccountBalanceMonitor: LedgerAccountBalanceMonitorSchema,
    LedgerAccountBalanceMonitorCreateRequest: LedgerAccountBalanceMonitorCreateRequestSchema,
    LedgerAccountBalanceMonitorUpdateRequest: LedgerAccountBalanceMonitorUpdateRequestSchema,
    LedgerAccountCategory: LedgerAccountCategorySchema,
    LedgerAccountCategoryCreateRequest: LedgerAccountCategoryCreateRequestSchema,
    LedgerAccountCategoryUpdateRequest: LedgerAccountCategoryUpdateRequestSchema,
    LedgerAccountCreateRequest: LedgerAccountCreateRequestSchema,
    LedgerAccountSettlement: LedgerAccountSettlementSchema,
    LedgerAccountSettlementCreateRequest: LedgerAccountSettlementCreateRequestSchema,
    LedgerAccountSettlementEntriesDeleteRequest: LedgerAccountSettlementEntriesDeleteRequestSchema,
    LedgerAccountSettlementEntriesPatchRequest: LedgerAccountSettlementEntriesPatchRequestSchema,
    LedgerAccountSettlementUpdateRequest: LedgerAccountSettlementUpdateRequestSchema,
    LedgerAccountStatement: LedgerAccountStatementSchema,
    LedgerAccountStatementCreateRequest: LedgerAccountStatementCreateRequestSchema,
    LedgerAccountUpdateRequest: LedgerAccountUpdateRequestSchema,
    LedgerBalance: LedgerBalanceSchema,
    LedgerBalances: LedgerBalancesSchema,
    LedgerBalancesWithEffectiveAt: LedgerBalancesWithEffectiveAtSchema,
    LedgerCreateRequest: LedgerCreateRequestSchema,
    LedgerEntry: LedgerEntrySchema,
    LedgerEntryCreateRequest: LedgerEntryCreateRequestSchema,
    LedgerEntryOfTransactionVersion: LedgerEntryOfTransactionVersionSchema,
    LedgerEntryPartialPostCreateRequest: LedgerEntryPartialPostCreateRequestSchema,
    LedgerEntryUpdateRequest: LedgerEntryUpdateRequestSchema,
    LedgerTransaction: LedgerTransactionSchema,
    LedgerTransactionCreateRequest: LedgerTransactionCreateRequestSchema,
    LedgerTransactionPartialPostCreateRequest: LedgerTransactionPartialPostCreateRequestSchema,
    LedgerTransactionReversalCreateRequest: LedgerTransactionReversalCreateRequestSchema,
    LedgerTransactionUpdateRequest: LedgerTransactionUpdateRequestSchema,
    LedgerTransactionVersion: LedgerTransactionVersionSchema,
    LedgerUpdateRequest: LedgerUpdateRequestSchema,
    LegalEntity: LegalEntitySchema,
    LegalEntityAddress: LegalEntityAddressSchema,
    LegalEntityAddressCreateRequest: LegalEntityAddressCreateRequestSchema,
    LegalEntityAssociation: LegalEntityAssociationSchema,
    LegalEntityAssociationCreateRequest: LegalEntityAssociationCreateRequestSchema,
    LegalEntityAssociationInlineCreateRequest: LegalEntityAssociationInlineCreateRequestSchema,
    LegalEntityBankSetting: LegalEntityBankSettingSchema,
    LegalEntityCreateRequest: LegalEntityCreateRequestSchema,
    LegalEntityIndustryClassification: LegalEntityIndustryClassificationSchema,
    LegalEntityRegulator: LegalEntityRegulatorSchema,
    LegalEntityUpdateRequest: LegalEntityUpdateRequestSchema,
    LegalEntityUpdateStatusRequest: LegalEntityUpdateStatusRequestSchema,
    LegalEntityWealthEmploymentDetail: LegalEntityWealthEmploymentDetailSchema,
    LineItem: LineItemSchema,
    LineItemRequest: LineItemRequestSchema,
    LineItemUpdateRequest: LineItemUpdateRequestSchema,
    PaymentAction: PaymentActionSchema,
    PaymentActionCreateRequest: PaymentActionCreateRequestSchema,
    PaymentActionUpdateRequest: PaymentActionUpdateRequestSchema,
    PaymentFlow: PaymentFlowSchema,
    PaymentFlowCreateRequest: PaymentFlowCreateRequestSchema,
    PaymentFlowUpdateRequest: PaymentFlowUpdateRequestSchema,
    PaymentOrder: PaymentOrderSchema,
    PaymentOrderAsyncCreateRequest: PaymentOrderAsyncCreateRequestSchema,
    PaymentOrderCreateRequest: PaymentOrderCreateRequestSchema,
    PaymentOrderDocumentCreateRequest: PaymentOrderDocumentCreateRequestSchema,
    PaymentOrderSubtype: PaymentOrderSubtypeSchema,
    PaymentOrderType: PaymentOrderTypeSchema,
    PaymentOrderUpdateRequest: PaymentOrderUpdateRequestSchema,
    PaymentReference: PaymentReferenceSchema,
    PaymentReferenceObject: PaymentReferenceObjectSchema,
    PingResponse: PingResponseSchema,
    ReconciliationRuleVariable: ReconciliationRuleVariableSchema,
    RequestedAction: RequestedActionSchema,
    Return: ReturnSchema,
    ReturnCreateRequest: ReturnCreateRequestSchema,
    Reversal: ReversalSchema,
    ReversalCreateRequest: ReversalCreateRequestSchema,
    RoutingDetail: RoutingDetailSchema,
    RoutingDetailCreateRequest: RoutingDetailCreateRequestSchema,
    RoutingNumberLookupRequest: RoutingNumberLookupRequestSchema,
    StandaloneIdentificationCreateRequest: StandaloneIdentificationCreateRequestSchema,
    ThirdPartyVerification: ThirdPartyVerificationSchema,
    Transaction: TransactionSchema,
    TransactionCreateRequest: TransactionCreateRequestSchema,
    TransactionLineItem: TransactionLineItemSchema,
    TransactionLineItemCreateRequest: TransactionLineItemCreateRequestSchema,
    TransactionUpdateRequest: TransactionUpdateRequestSchema,
    VirtualAccount: VirtualAccountSchema,
    VirtualAccountCreateRequest: VirtualAccountCreateRequestSchema,
    VirtualAccountSetting: VirtualAccountSettingSchema,
    VirtualAccountSettingCreateRequest: VirtualAccountSettingCreateRequestSchema,
    VirtualAccountUpdateRequest: VirtualAccountUpdateRequestSchema,
  })
  .get('/api/account_collection_flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listAccountCollectionFlowsQuery,
    response: {
      200: ApiModel.listAccountCollectionFlowsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountCollectionFlow'],
      summary: 'list account_collection_flows',
      operationId: 'listAccountCollectionFlows',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/account_collection_flows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createAccountCollectionFlowHeaders,
    body: 'AccountCollectionFlowCreateRequest',
    response: {
      201: 'AccountCollectionFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountCollectionFlow'],
      summary: 'create account_collection_flow',
      operationId: 'createAccountCollectionFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/account_collection_flows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountCollectionFlowParams,
    headers: ApiModel.getAccountCollectionFlowHeaders,
    response: {
      200: 'AccountCollectionFlow',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountCollectionFlow'],
      summary: 'get account_collection_flow',
      operationId: 'getAccountCollectionFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/account_collection_flows/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAccountCollectionFlowParams,
    headers: ApiModel.updateAccountCollectionFlowHeaders,
    body: 'AccountCollectionFlowUpdateRequest',
    response: {
      200: 'AccountCollectionFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountCollectionFlow'],
      summary: 'update account_collection_flow',
      operationId: 'updateAccountCollectionFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/bulk_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listBulkRequestsQuery,
    response: {
      200: ApiModel.listBulkRequestsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BulkRequest'],
      summary: 'list bulk_requests',
      operationId: 'listBulkRequests',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/bulk_requests', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createBulkRequestHeaders,
    body: 'BulkRequestCreateRequest',
    response: {
      201: 'BulkRequest',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BulkRequest'],
      summary: 'create bulk_request',
      operationId: 'createBulkRequest',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/bulk_requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBulkRequestParams,
    response: {
      200: 'BulkRequest',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BulkRequest'],
      summary: 'get bulk_request',
      operationId: 'getBulkRequest',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/bulk_results', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listBulkResultsQuery,
    response: {
      200: ApiModel.listBulkResultsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BulkResult'],
      summary: 'list bulk_results',
      operationId: 'listBulkResults',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/bulk_results/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBulkResultParams,
    response: {
      200: 'BulkResult',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BulkResult'],
      summary: 'get bulk_result',
      operationId: 'getBulkResult',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/cases', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCasesQuery,
    response: {
      200: ApiModel.listCasesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Case'],
      summary: 'list cases',
      description: 'Get a list of cases.',
      operationId: 'listCases',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/cases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCaseParams,
    response: {
      200: 'Case',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Case'],
      summary: 'get case',
      description: 'Get details on a single case.',
      operationId: 'getCase',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/connection_legal_entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listConnectionLegalEntitiesQuery,
    response: {
      200: ApiModel.listConnectionLegalEntitiesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ConnectionLegalEntity'],
      summary: 'list connection_legal_entities',
      description: 'Get a list of all connection legal entities.',
      operationId: 'listConnectionLegalEntities',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/connection_legal_entities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createConnectionLegalEntityHeaders,
    body: 'ConnectionLegalEntityCreateRequest',
    response: {
      201: 'ConnectionLegalEntity',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ConnectionLegalEntity'],
      summary: 'create connection_legal_entity',
      description: 'Create a connection legal entity.',
      operationId: 'createConnectionLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/connection_legal_entities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getConnectionLegalEntityParams,
    headers: ApiModel.getConnectionLegalEntityHeaders,
    response: {
      200: 'ConnectionLegalEntity',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ConnectionLegalEntity'],
      summary: 'get connection_legal_entity',
      description: 'Get details on a single connection legal entity.',
      operationId: 'getConnectionLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/connection_legal_entities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateConnectionLegalEntityParams,
    body: 'ConnectionLegalEntityUpdateRequest',
    response: {
      200: 'ConnectionLegalEntity',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ConnectionLegalEntity'],
      summary: 'update connection_legal_entity',
      description: 'Update a connection legal entity.',
      operationId: 'updateConnectionLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listConnectionsQuery,
    response: {
      200: ApiModel.listConnectionsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Connection'],
      summary: 'list connections',
      description: 'Get a list of all connections.',
      operationId: 'listConnections',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/counterparties', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listCounterpartiesQuery,
    response: {
      200: ApiModel.listCounterpartiesResponse200,
      400: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'list counterparties',
      description: 'Get a paginated list of all counterparties.',
      operationId: 'listCounterparties',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/counterparties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createCounterpartyHeaders,
    body: 'CounterpartyCreateRequest',
    response: {
      201: 'Counterparty',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'create counterparty',
      description: 'Create a new counterparty.',
      operationId: 'createCounterparty',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/counterparties/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getCounterpartyParams,
    response: {
      200: 'Counterparty',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'show counterparty',
      description: 'Get details on a single counterparty.',
      operationId: 'getCounterparty',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/counterparties/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteCounterpartyParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'delete counterparty',
      description: 'Deletes a given counterparty.',
      operationId: 'deleteCounterparty',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/counterparties/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateCounterpartyParams,
    body: 'CounterpartyUpdateRequest',
    response: {
      200: 'Counterparty',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'update counterparty',
      description: 'Updates a given counterparty with new information.',
      operationId: 'updateCounterparty',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/counterparties/:id/collect_account', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.collectAccountDetailsParams,
    headers: ApiModel.collectAccountDetailsHeaders,
    body: 'CounterpartyCollectAccountRequest',
    response: {
      200: 'CounterpartyCollectAccountResponse',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Counterparty'],
      summary: 'collect account details',
      description: 'Send an email requesting account details.',
      operationId: 'collectAccountDetails',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/documents', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listDocumentsQuery,
    response: {
      200: ApiModel.listDocumentsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'list documents',
      description: 'Get a list of documents.',
      operationId: 'listDocuments',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/documents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createDocumentHeaders,
    body: ApiModel.createDocumentBody,
    response: {
      201: 'Document',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'create document',
      description: 'Create a document.',
      operationId: 'createDocument',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDocumentParams,
    response: {
      200: 'Document',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'get document',
      description: 'Get an existing document.',
      operationId: 'getDocument',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/documents/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadDocumentParams,
    response: {
      302: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'download document',
      description: 'Download an existing document.',
      operationId: 'downloadDocument',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/embeddable_flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listEmbeddableFlowsQuery,
    response: {
      200: ApiModel.listEmbeddableFlowsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['EmbeddableFlow'],
      summary: 'list embeddable_flows',
      operationId: 'listEmbeddableFlows',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/embeddable_flows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createEmbeddableFlowHeaders,
    body: 'EmbeddableFlowCreateRequest',
    response: {
      201: 'EmbeddableFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['EmbeddableFlow'],
      summary: 'create embeddable_flow',
      operationId: 'createEmbeddableFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/embeddable_flows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEmbeddableFlowParams,
    headers: ApiModel.getEmbeddableFlowHeaders,
    response: {
      200: 'EmbeddableFlow',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['EmbeddableFlow'],
      summary: 'get embeddable_flow',
      operationId: 'getEmbeddableFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/embeddable_flows/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateEmbeddableFlowParams,
    headers: ApiModel.updateEmbeddableFlowHeaders,
    body: 'EmbeddableFlowUpdateRequest',
    response: {
      200: 'EmbeddableFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['EmbeddableFlow'],
      summary: 'update embeddable_flow',
      operationId: 'updateEmbeddableFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listEventsQuery,
    response: {
      200: ApiModel.listEventsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Event'],
      summary: 'list events',
      operationId: 'listEvents',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEventParams,
    response: {
      200: 'Event',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Event'],
      summary: 'get event',
      operationId: 'getEvent',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/expected_payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listExpectedPaymentsQuery,
    response: {
      200: ApiModel.listExpectedPaymentsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExpectedPayment'],
      summary: 'list expected_payments',
      operationId: 'listExpectedPayments',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/expected_payments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createExpectedPaymentHeaders,
    body: 'ExpectedPaymentCreateRequest',
    response: {
      201: 'ExpectedPayment',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExpectedPayment'],
      summary: 'create expected payment',
      operationId: 'createExpectedPayment',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/expected_payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getExpectedPaymentParams,
    response: {
      200: 'ExpectedPayment',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExpectedPayment'],
      summary: 'get expected payment',
      operationId: 'getExpectedPayment',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/expected_payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteExpectedPaymentParams,
    response: {
      200: 'ExpectedPayment',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExpectedPayment'],
      summary: 'delete expected payment',
      operationId: 'deleteExpectedPayment',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/expected_payments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateExpectedPaymentParams,
    body: 'ExpectedPaymentUpdateRequest',
    response: {
      200: 'ExpectedPayment',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExpectedPayment'],
      summary: 'update expected payment',
      operationId: 'updateExpectedPayment',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/external_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listExternalAccountsQuery,
    response: {
      200: ApiModel.listExternalAccountsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'list external accounts',
      operationId: 'listExternalAccounts',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/external_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createExternalAccountHeaders,
    body: 'ExternalAccountCreateRequest',
    response: {
      201: 'ExternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'create external account',
      operationId: 'createExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/external_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getExternalAccountParams,
    response: {
      200: 'ExternalAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'show external account',
      operationId: 'getExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/external_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteExternalAccountParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'delete external account',
      operationId: 'deleteExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/external_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateExternalAccountParams,
    body: 'ExternalAccountUpdateRequest',
    response: {
      200: 'ExternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'update external account',
      operationId: 'updateExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/external_accounts/:id/complete_verification', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.completeVerificationExternalAccountParams,
    headers: ApiModel.completeVerificationExternalAccountHeaders,
    body: 'ExternalAccountCompleteVerificationRequest',
    response: {
      200: 'ExternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'complete verification of external account',
      operationId: 'completeVerificationExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/external_accounts/:id/verify', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyExternalAccountParams,
    headers: ApiModel.verifyExternalAccountHeaders,
    body: 'ExternalAccountVerifyRequest',
    response: {
      200: ApiModel.verifyExternalAccountResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ExternalAccount'],
      summary: 'verify external account',
      operationId: 'verifyExternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/foreign_exchange_quotes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listQuotesQuery,
    response: {
      200: ApiModel.listQuotesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ForeignExchangeQuote'],
      summary: 'list foreign_exchange_quotes',
      operationId: 'listQuotes',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/foreign_exchange_quotes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createQuoteHeaders,
    body: 'ForeignExchangeQuoteCreateRequest',
    response: {
      201: 'ForeignExchangeQuote',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ForeignExchangeQuote'],
      summary: 'create foreign_exchange_quote',
      operationId: 'createQuote',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/foreign_exchange_quotes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getQuoteParams,
    response: {
      200: 'ForeignExchangeQuote',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['ForeignExchangeQuote'],
      summary: 'get foreign_exchange_quote',
      operationId: 'getQuote',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/holds', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listHoldsQuery,
    response: {
      200: ApiModel.listHoldsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Hold'],
      summary: 'list holds',
      description: 'Get a list of holds.',
      operationId: 'listHolds',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/holds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createHoldHeaders,
    body: ApiModel.createHoldBody,
    response: {
      201: 'Hold',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Hold'],
      summary: 'create hold',
      description: 'Create a new hold',
      operationId: 'createHold',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/holds/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.showHoldParams,
    response: {
      200: 'Hold',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Hold'],
      summary: 'show hold',
      description: 'Get a specific hold',
      operationId: 'showHold',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/holds/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateHoldParams,
    body: ApiModel.updateHoldBody,
    response: {
      200: 'Hold',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Hold'],
      summary: 'update hold',
      description: 'Update a hold',
      operationId: 'updateHold',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/identifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createIdentificationHeaders,
    body: 'StandaloneIdentificationCreateRequest',
    response: {
      201: 'Identification',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Identification'],
      summary: 'create identification',
      description: 'Create an Identification for a Legal Entity.',
      operationId: 'createIdentification',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/identifications/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getIdentificationParams,
    response: {
      200: 'Identification',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Identification'],
      summary: 'get identification',
      description: 'Get an existing Identification.',
      operationId: 'getIdentification',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/identifications/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateIdentificationParams,
    body: 'IdentificationUpdateRequest',
    response: {
      200: 'Identification',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Identification'],
      summary: 'update identification',
      description: 'Update an existing Identification.',
      operationId: 'updateIdentification',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/incoming_payment_details', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listIncomingPaymentDetailsQuery,
    response: {
      200: ApiModel.listIncomingPaymentDetailsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['IncomingPaymentDetail'],
      summary: 'list incoming payment_details',
      description: 'Get a list of Incoming Payment Details.',
      operationId: 'listIncomingPaymentDetails',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/incoming_payment_details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getIncomingPaymentDetailParams,
    response: {
      200: 'IncomingPaymentDetail',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['IncomingPaymentDetail'],
      summary: 'get incoming payment detail',
      description: 'Get an existing Incoming Payment Detail.',
      operationId: 'getIncomingPaymentDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/incoming_payment_details/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateIncomingPaymentDetailParams,
    body: 'IncomingPaymentDetailUpdateRequest',
    response: {
      200: 'IncomingPaymentDetail',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['IncomingPaymentDetail'],
      summary: 'update incoming payment detail',
      description: 'Update an existing Incoming Payment Detail.',
      operationId: 'updateIncomingPaymentDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/internal_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listInternalAccountsQuery,
    response: {
      200: ApiModel.listInternalAccountsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InternalAccount'],
      summary: 'list internal accounts',
      operationId: 'listInternalAccounts',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/internal_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createInternalAccountHeaders,
    body: 'InternalAccountCreateRequest',
    response: {
      201: 'InternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InternalAccount'],
      summary: 'create internal account',
      operationId: 'createInternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/internal_accounts/:internal_account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInternalAccountParams,
    response: {
      200: 'InternalAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InternalAccount'],
      summary: 'get internal account',
      operationId: 'getInternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/internal_accounts/:internal_account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInternalAccountParams,
    body: 'InternalAccountUpdateRequest',
    response: {
      200: 'InternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['InternalAccount'],
      summary: 'update internal account',
      operationId: 'updateInternalAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/internal_accounts/:internal_account_id/request_closure', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestInternalAccountClosureParams,
    response: {
      200: 'InternalAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InternalAccount'],
      summary: 'request closure of internal account',
      description:
        'This endpoint has been deprecated. Request closure with PATCH /api/internal_accounts/{id} and status: "pending_closure".',
      operationId: 'requestInternalAccountClosure',
      security: [{ basic_auth: [] }],
    },
  })
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateAccountCapabilityParams,
      body: 'AccountCapabilityUpdateRequest',
      response: {
        200: 'AccountCapability',
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        415: 'ErrorMessage',
        422: t.Void(),
        429: t.Void(),
      },
      detail: {
        tags: ['AccountCapability'],
        summary: 'update account_capability',
        operationId: 'updateAccountCapability',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .get('/api/internal_accounts/:internal_account_id/balance_reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listBalanceReportsParams,
    query: ApiModel.listBalanceReportsQuery,
    response: {
      200: ApiModel.listBalanceReportsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BalanceReport'],
      summary: 'list balance_reports',
      description: 'Get all balance reports for a given internal account.',
      operationId: 'listBalanceReports',
      security: [{ basic_auth: [] }],
    },
  })
  .post(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createBalanceReportParams,
      headers: ApiModel.createBalanceReportHeaders,
      body: 'BalanceReportCreateRequest',
      response: {
        201: 'BalanceReport',
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        415: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['BalanceReport'],
        summary: 'create balance reports',
        operationId: 'createBalanceReport',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .get('/api/internal_accounts/:internal_account_id/balance_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getBalanceReportParams,
    response: {
      200: 'BalanceReport',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BalanceReport'],
      summary: 'get balance_report',
      description: 'Get a single balance report for a given internal account.',
      operationId: 'getBalanceReport',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/internal_accounts/:internal_account_id/balance_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteBalanceReportParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['BalanceReport'],
      summary: 'delete balance_report',
      description: 'Deletes a given balance report.',
      operationId: 'deleteBalanceReport',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listInvoicesQuery,
    response: {
      200: ApiModel.listInvoicesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Invoice'],
      summary: 'list invoices',
      operationId: 'listInvoices',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/invoices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createInvoiceHeaders,
    body: 'InvoiceCreateRequest',
    response: {
      200: 'Invoice',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Invoice'],
      summary: 'create invoice',
      operationId: 'createInvoice',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/invoices/:invoice_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInvoiceParams,
    response: {
      200: 'Invoice',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Invoice'],
      summary: 'get invoice',
      operationId: 'getInvoice',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/invoices/:invoice_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInvoiceParams,
    body: 'InvoiceUpdateRequest',
    response: {
      200: 'Invoice',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Invoice'],
      summary: 'update invoice',
      operationId: 'updateInvoice',
      security: [{ basic_auth: [] }],
    },
  })
  .put('/api/invoices/:invoice_id/payment_orders/:payment_order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addPaymentOrderToInvoiceParams,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'add payment_order_id to invoice',
      description: 'Add a payment order to an invoice.',
      operationId: 'addPaymentOrderToInvoice',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/invoices/:invoice_id/invoice_line_items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listInvoiceLineItemsParams,
    query: ApiModel.listInvoiceLineItemsQuery,
    response: {
      200: ApiModel.listInvoiceLineItemsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InvoiceLineItem'],
      summary: 'list invoice_line_items',
      operationId: 'listInvoiceLineItems',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/invoices/:invoice_id/invoice_line_items', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createInvoiceLineItemParams,
    headers: ApiModel.createInvoiceLineItemHeaders,
    body: 'InvoiceLineItemCreateRequest',
    response: {
      200: 'InvoiceLineItem',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InvoiceLineItem'],
      summary: 'create invoice_line_item',
      operationId: 'createInvoiceLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/invoices/:invoice_id/invoice_line_items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getInvoiceLineItemParams,
    response: {
      200: 'InvoiceLineItem',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InvoiceLineItem'],
      summary: 'get invoice_line_item',
      operationId: 'getInvoiceLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/invoices/:invoice_id/invoice_line_items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInvoiceLineItemParams,
    response: {
      200: 'InvoiceLineItem',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InvoiceLineItem'],
      summary: 'delete invoice_line_item',
      operationId: 'deleteInvoiceLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/invoices/:invoice_id/invoice_line_items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInvoiceLineItemParams,
    body: 'InvoiceLineItemUpdateRequest',
    response: {
      200: 'InvoiceLineItem',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['InvoiceLineItem'],
      summary: 'update invoice_line_item',
      operationId: 'updateInvoiceLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listJournalEntriesQuery,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalEntry'],
      summary: 'list journal_entries',
      description: 'Retrieve a list of journal entries',
      operationId: 'listJournalEntries',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_entries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJournalEntryParams,
    response: {
      200: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalEntry'],
      summary: 'show journal_entry',
      description: 'Retrieve a specific journal entry',
      operationId: 'getJournalEntry',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listJournalReportsQuery,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['JournalReport'],
      summary: 'list journal_reports',
      description: 'Retrieve a list of journal reports',
      operationId: 'listJournalReports',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJournalReportParams,
    response: {
      200: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalReport'],
      summary: 'show journal_report',
      description: 'Retrieve a specific journal report',
      operationId: 'getJournalReport',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/journal_reports/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateJournalReportParams,
    body: ApiModel.updateJournalReportBody,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      415: 'ErrorMessage',
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalReport'],
      summary: 'update journal_report',
      description: 'Update a journal report',
      operationId: 'updateJournalReport',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listJournalSourcesQuery,
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalSource'],
      summary: 'list journal_sources',
      description: 'Retrieve a list of journal sources',
      operationId: 'listJournalSources',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/journal_sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJournalSourceParams,
    response: {
      200: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['JournalSource'],
      summary: 'show journal_source',
      description: 'Retrieve a specific journal source',
      operationId: 'getJournalSource',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_balance_monitors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerAccountBalanceMonitorsQuery,
    response: {
      200: ApiModel.listLedgerAccountBalanceMonitorsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'list ledger_account_balance_monitors',
      description: 'Get a list of ledger account balance monitors.',
      operationId: 'listLedgerAccountBalanceMonitors',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_account_balance_monitors', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerAccountBalanceMonitorHeaders,
    body: 'LedgerAccountBalanceMonitorCreateRequest',
    response: {
      201: 'LedgerAccountBalanceMonitor',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'create ledger_account_balance_monitor',
      description: 'Create a ledger account balance monitor.',
      operationId: 'createLedgerAccountBalanceMonitor',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_balance_monitors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerAccountBalanceMonitorParams,
    response: {
      200: 'LedgerAccountBalanceMonitor',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'get ledger_account_balance_monitor',
      description: 'Get details on a single ledger account balance monitor.',
      operationId: 'getLedgerAccountBalanceMonitor',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/ledger_account_balance_monitors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLedgerAccountBalanceMonitorParams,
    response: {
      200: 'LedgerAccountBalanceMonitor',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'delete ledger_account_balance_monitor',
      description: 'Delete a ledger account balance monitor.',
      operationId: 'deleteLedgerAccountBalanceMonitor',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_account_balance_monitors/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerAccountBalanceMonitorParams,
    body: 'LedgerAccountBalanceMonitorUpdateRequest',
    response: {
      200: 'LedgerAccountBalanceMonitor',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountBalanceMonitor'],
      summary: 'update ledger_account_balance_monitor',
      description: 'Update a ledger account balance monitor.',
      operationId: 'updateLedgerAccountBalanceMonitor',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerAccountCategoriesQuery,
    response: {
      200: ApiModel.listLedgerAccountCategoriesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountCategory'],
      summary: 'list ledger_account_categories',
      description: 'Get a list of ledger account categories.',
      operationId: 'listLedgerAccountCategories',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_account_categories', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerAccountCategoryHeaders,
    body: 'LedgerAccountCategoryCreateRequest',
    response: {
      201: 'LedgerAccountCategory',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountCategory'],
      summary: 'create ledger_account_category',
      description: 'Create a ledger account category.',
      operationId: 'createLedgerAccountCategory',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_categories/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerAccountCategoryParams,
    query: ApiModel.getLedgerAccountCategoryQuery,
    response: {
      200: 'LedgerAccountCategory',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountCategory'],
      summary: 'get ledger_account_category',
      description: 'Get the details on a single ledger account category.',
      operationId: 'getLedgerAccountCategory',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/ledger_account_categories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLedgerAccountCategoryParams,
    response: {
      200: 'LedgerAccountCategory',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountCategory'],
      summary: 'delete ledger_account_category',
      description: 'Delete a ledger account category.',
      operationId: 'deleteLedgerAccountCategory',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_account_categories/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerAccountCategoryParams,
    body: 'LedgerAccountCategoryUpdateRequest',
    response: {
      200: 'LedgerAccountCategory',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountCategory'],
      summary: 'update ledger_account_category',
      description: 'Update the details of a ledger account category.',
      operationId: 'updateLedgerAccountCategory',
      security: [{ basic_auth: [] }],
    },
  })
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addLedgerAccountCategoryToLedgerAccountCategoryParams,
      response: {
        200: t.Void(),
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['LedgerAccountCategory'],
        summary: 'add ledger_account_category to ledger_account_category',
        description: 'Add a ledger account category to a ledger account category.',
        operationId: 'addLedgerAccountCategoryToLedgerAccountCategory',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteLedgerAccountCategoryFromLedgerAccountCategoryParams,
      response: {
        200: t.Void(),
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['LedgerAccountCategory'],
        summary: 'delete ledger_account_category from ledger_account_category',
        description: 'Delete a ledger account category from a ledger account category.',
        operationId: 'deleteLedgerAccountCategoryFromLedgerAccountCategory',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addLedgerAccountToLedgerAccountCategoryParams,
      response: {
        200: t.Void(),
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['LedgerAccountCategory'],
        summary: 'add ledger_account to ledger_account_category',
        description: 'Add a ledger account to a ledger account category.',
        operationId: 'addLedgerAccountToLedgerAccountCategory',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.removeLedgerAccountFromLedgerAccountCategoryParams,
      response: {
        200: t.Void(),
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['LedgerAccountCategory'],
        summary: 'remove ledger_account from ledger_account_category',
        description: 'Remove a ledger account from a ledger account category.',
        operationId: 'removeLedgerAccountFromLedgerAccountCategory',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .get('/api/ledger_account_settlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerAccountSettlementsQuery,
    response: {
      200: ApiModel.listLedgerAccountSettlementsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'list ledger_account_settlements',
      description: 'Get a list of ledger account settlements.',
      operationId: 'listLedgerAccountSettlements',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_account_settlements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerAccountSettlementHeaders,
    body: 'LedgerAccountSettlementCreateRequest',
    response: {
      201: 'LedgerAccountSettlement',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'create ledger_account_settlement',
      description: 'Create a ledger account settlement.',
      operationId: 'createLedgerAccountSettlement',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_settlements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerAccountSettlementParams,
    response: {
      200: 'LedgerAccountSettlement',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'get ledger_account_settlement',
      description: 'Get details on a single ledger account settlement.',
      operationId: 'getLedgerAccountSettlement',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_account_settlements/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerAccountSettlementParams,
    body: 'LedgerAccountSettlementUpdateRequest',
    response: {
      200: 'LedgerAccountSettlement',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'update ledger_account_settlement',
      description: 'Update the details of a ledger account settlement.',
      operationId: 'updateLedgerAccountSettlement',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/ledger_account_settlements/:id/ledger_entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLedgerAccountSettlementEntriesParams,
    body: 'LedgerAccountSettlementEntriesDeleteRequest',
    response: {
      200: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'delete ledger_account_settlement_entries',
      description: 'Remove ledger entries from a draft ledger account settlement.',
      operationId: 'deleteLedgerAccountSettlementEntries',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_account_settlements/:id/ledger_entries', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchLedgerAccountSettlementEntriesParams,
    body: 'LedgerAccountSettlementEntriesPatchRequest',
    response: {
      200: t.Void(),
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountSettlement'],
      summary: 'patch ledger_account_settlement_entries',
      description: 'Add ledger entries to a draft ledger account settlement.',
      operationId: 'patchLedgerAccountSettlementEntries',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_account_statements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerAccountStatementHeaders,
    body: 'LedgerAccountStatementCreateRequest',
    response: {
      201: 'LedgerAccountStatement',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountStatement'],
      summary: 'create ledger_account_statement',
      description: 'Create a ledger account statement.',
      operationId: 'createLedgerAccountStatement',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_account_statements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerAccountStatementParams,
    response: {
      200: 'LedgerAccountStatement',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccountStatement'],
      summary: 'get ledger_account_statement',
      description: 'Get details on a single ledger account statement.',
      operationId: 'getLedgerAccountStatement',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerAccountsQuery,
    response: {
      200: ApiModel.listLedgerAccountsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccount'],
      summary: 'list ledger_accounts',
      description: 'Get a list of ledger accounts.',
      operationId: 'listLedgerAccounts',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerAccountHeaders,
    body: 'LedgerAccountCreateRequest',
    response: {
      201: 'LedgerAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccount'],
      summary: 'create ledger_account',
      description: 'Create a ledger account.',
      operationId: 'createLedgerAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerAccountParams,
    query: ApiModel.getLedgerAccountQuery,
    response: {
      200: 'LedgerAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccount'],
      summary: 'get ledger_account',
      description: 'Get details on a single ledger account.',
      operationId: 'getLedgerAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/ledger_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLedgerAccountParams,
    response: {
      200: 'LedgerAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccount'],
      summary: 'delete ledger_account',
      description: 'Delete a ledger account.',
      operationId: 'deleteLedgerAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerAccountParams,
    body: 'LedgerAccountUpdateRequest',
    response: {
      200: 'LedgerAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerAccount'],
      summary: 'update ledger_account',
      description: 'Update the details of a ledger account.',
      operationId: 'updateLedgerAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerEntriesQuery,
    response: {
      200: ApiModel.listLedgerEntriesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerEntry'],
      summary: 'list ledger_entries',
      description: 'Get a list of all ledger entries.',
      operationId: 'listLedgerEntries',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_entries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerEntryParams,
    query: ApiModel.getLedgerEntryQuery,
    response: {
      200: 'LedgerEntry',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerEntry'],
      summary: 'get ledger_entry',
      description: 'Get details on a single ledger entry.',
      operationId: 'getLedgerEntry',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_entries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerEntryParams,
    body: 'LedgerEntryUpdateRequest',
    response: {
      200: 'LedgerEntry',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerEntry'],
      summary: 'update ledger_entry',
      description: 'Update the details of a ledger entry.',
      operationId: 'updateLedgerEntry',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_transaction_versions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerTransactionVersionsQuery,
    response: {
      200: ApiModel.listLedgerTransactionVersionsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transaction_versions',
      description: 'Get a list of ledger transaction versions.',
      operationId: 'listLedgerTransactionVersions',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgerTransactionsQuery,
    response: {
      200: ApiModel.listLedgerTransactionsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transactions',
      description: 'Get a list of ledger transactions.',
      operationId: 'listLedgerTransactions',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_transactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerTransactionHeaders,
    body: 'LedgerTransactionCreateRequest',
    response: {
      201: 'LedgerTransaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction',
      description: 'Create a ledger transaction.',
      operationId: 'createLedgerTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_transactions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerTransactionParams,
    response: {
      200: 'LedgerTransaction',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'get ledger_transaction',
      description: 'Get details on a single ledger transaction.',
      operationId: 'getLedgerTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledger_transactions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerTransactionParams,
    body: 'LedgerTransactionUpdateRequest',
    response: {
      200: 'LedgerTransaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: 'ErrorMessage',
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'update ledger_transaction',
      description: 'Update the details of a ledger transaction.',
      operationId: 'updateLedgerTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_transactions/:id/partial_post', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateLedgerTransactionPartialPostParams,
    body: 'LedgerTransactionPartialPostCreateRequest',
    response: {
      201: 'LedgerTransaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction partial post',
      description: 'Create a ledger transaction that partially posts another ledger transaction.',
      operationId: 'CreateLedgerTransactionPartialPost',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledger_transactions/:id/reversal', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CreateLedgerTransactionReversalParams,
    body: 'LedgerTransactionReversalCreateRequest',
    response: {
      201: 'LedgerTransaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'create ledger_transaction reversal',
      description: 'Create a ledger transaction reversal.',
      operationId: 'CreateLedgerTransactionReversal',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledger_transactions/:id/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listLedgerTransactionVersionsNestedParams,
    query: ApiModel.listLedgerTransactionVersionsNestedQuery,
    response: {
      200: ApiModel.listLedgerTransactionVersionsNestedResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LedgerTransaction'],
      summary: 'list ledger_transaction versions',
      description: 'Get a list of ledger transaction versions.',
      operationId: 'listLedgerTransactionVersionsNested',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledgers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLedgersQuery,
    response: {
      200: ApiModel.listLedgersResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Ledger'],
      summary: 'list ledgers',
      description: 'Get a list of ledgers.',
      operationId: 'listLedgers',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/ledgers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLedgerHeaders,
    body: 'LedgerCreateRequest',
    response: {
      201: 'Ledger',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Ledger'],
      summary: 'create ledger',
      description: 'Create a ledger.',
      operationId: 'createLedger',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ledgers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLedgerParams,
    response: {
      200: 'Ledger',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Ledger'],
      summary: 'get ledger',
      description: 'Get details on a single ledger.',
      operationId: 'getLedger',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/ledgers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLedgerParams,
    response: {
      200: 'Ledger',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Ledger'],
      summary: 'delete ledger',
      description: 'Delete a ledger.',
      operationId: 'deleteLedger',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/ledgers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLedgerParams,
    body: 'LedgerUpdateRequest',
    response: {
      200: 'Ledger',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Ledger'],
      summary: 'update ledger',
      description: 'Update the details of a ledger.',
      operationId: 'updateLedger',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/legal_entities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listLegalEntitiesQuery,
    response: {
      200: ApiModel.listLegalEntitiesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntity'],
      summary: 'list legal_entities',
      description: 'Get a list of all legal entities.',
      operationId: 'listLegalEntities',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/legal_entities', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLegalEntityHeaders,
    body: 'LegalEntityCreateRequest',
    response: {
      201: 'LegalEntity',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntity'],
      summary: 'create legal_entity',
      description: 'Create a legal entity. All country fields use ISO 3166-1 alpha-2 (e.g. US).',
      operationId: 'createLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/legal_entities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLegalEntityParams,
    headers: ApiModel.getLegalEntityHeaders,
    response: {
      200: 'LegalEntity',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntity'],
      summary: 'get legal_entity',
      description: 'Get details on a single legal entity.',
      operationId: 'getLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/legal_entities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLegalEntityParams,
    body: 'LegalEntityUpdateRequest',
    response: {
      200: 'LegalEntity',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntity'],
      summary: 'update legal entity',
      description: 'Update a legal entity.',
      operationId: 'updateLegalEntity',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/legal_entity_associations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createLegalEntityAssociationHeaders,
    body: 'LegalEntityAssociationCreateRequest',
    response: {
      201: 'LegalEntityAssociation',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntityAssociation'],
      summary: 'create legal_entity_association',
      description: 'Add an associated legal entity to a business legal entity.',
      operationId: 'createLegalEntityAssociation',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/legal_entity_associations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteLegalEntityAssociationParams,
    response: {
      200: 'LegalEntityAssociation',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntityAssociation'],
      summary: 'delete legal_entity_association',
      description: 'Remove an associated legal entity from a business legal entity.',
      operationId: 'deleteLegalEntityAssociation',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_actions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPaymentActionsQuery,
    response: {
      200: ApiModel.listPaymentActionsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentAction'],
      summary: 'list payment_actions',
      description: 'Get a list of all payment actions.',
      operationId: 'listPaymentActions',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/payment_actions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createPaymentActionHeaders,
    body: 'PaymentActionCreateRequest',
    response: {
      201: 'PaymentAction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentAction'],
      summary: 'create payment_action',
      description: 'Create a payment action.',
      operationId: 'createPaymentAction',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_actions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPaymentActionParams,
    response: {
      200: 'PaymentAction',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentAction'],
      summary: 'get payment_action',
      description: 'Get details on a single payment action.',
      operationId: 'getPaymentAction',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/payment_actions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePaymentActionParams,
    body: 'PaymentActionUpdateRequest',
    response: {
      200: 'PaymentAction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentAction'],
      summary: 'update payment_action',
      description: 'Update a single payment action.',
      operationId: 'updatePaymentAction',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPaymentFlowsQuery,
    response: {
      200: ApiModel.listPaymentFlowsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentFlow'],
      summary: 'list payment_flows',
      operationId: 'listPaymentFlows',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/payment_flows', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createPaymentFlowHeaders,
    body: 'PaymentFlowCreateRequest',
    response: {
      201: 'PaymentFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentFlow'],
      summary: 'create payment_flow',
      operationId: 'createPaymentFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_flows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPaymentFlowParams,
    headers: ApiModel.getPaymentFlowHeaders,
    response: {
      200: 'PaymentFlow',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentFlow'],
      summary: 'get payment_flow',
      operationId: 'getPaymentFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/payment_flows/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePaymentFlowParams,
    headers: ApiModel.updatePaymentFlowHeaders,
    body: 'PaymentFlowUpdateRequest',
    response: {
      200: 'PaymentFlow',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentFlow'],
      summary: 'update payment_flow',
      operationId: 'updatePaymentFlow',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPaymentOrdersQuery,
    response: {
      200: ApiModel.listPaymentOrdersResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'list payment orders',
      description: 'Get a list of all payment orders',
      operationId: 'listPaymentOrders',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/payment_orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createPaymentOrderHeaders,
    body: 'PaymentOrderCreateRequest',
    response: {
      201: 'PaymentOrder',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'create payment order',
      description: 'Create a new Payment Order',
      operationId: 'createPaymentOrder',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/payment_orders/create_async', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createAsyncPaymentOrderHeaders,
    body: 'PaymentOrderAsyncCreateRequest',
    response: {
      202: 'AsyncResponse',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'create async payment order',
      description: 'Create a new payment order asynchronously',
      operationId: 'createAsyncPaymentOrder',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_orders/:payment_order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPaymentOrderParams,
    response: {
      200: 'PaymentOrder',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'get payment order',
      description: 'Get details on a single payment order',
      operationId: 'getPaymentOrder',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/payment_orders/:payment_order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePaymentOrderParams,
    body: 'PaymentOrderUpdateRequest',
    response: {
      200: 'PaymentOrder',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentOrder'],
      summary: 'update payment order',
      description: 'Update a payment order',
      operationId: 'updatePaymentOrder',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_orders/:payment_order_id/reversals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listReversalsParams,
    query: ApiModel.listReversalsQuery,
    response: {
      200: ApiModel.listReversalsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Reversal'],
      summary: 'list reversals',
      description: 'Get a list of all reversals of a payment order.',
      operationId: 'listReversals',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/payment_orders/:payment_order_id/reversals', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createReversalParams,
    headers: ApiModel.createReversalHeaders,
    body: 'ReversalCreateRequest',
    response: {
      201: 'Reversal',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Reversal'],
      summary: 'create reversal',
      description: 'Create a reversal for a payment order.',
      operationId: 'createReversal',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_orders/:payment_order_id/reversals/:reversal_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReversalParams,
    response: {
      200: 'Reversal',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Reversal'],
      summary: 'show reversal',
      description: 'Get details on a single reversal of a payment order.',
      operationId: 'getReversal',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_references', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPaymentReferencesQuery,
    response: {
      200: ApiModel.listPaymentReferencesResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      422: ApiModel.listPaymentReferencesResponse422,
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentReference'],
      summary: 'list payment_references',
      operationId: 'listPaymentReferences',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/payment_references/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPaymentReferenceParams,
    response: {
      200: 'PaymentReferenceObject',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['PaymentReference'],
      summary: 'get payment_reference',
      operationId: 'getPaymentReference',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PingResponse', 401: 'ErrorMessage', 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Ping'],
      summary: 'ping api',
      description:
        'A test endpoint often used to confirm credentials and headers are being passed in correctly.',
      operationId: 'pingAPI',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/returns', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listReturnsQuery,
    response: {
      200: ApiModel.listReturnsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Return'],
      summary: 'list returns',
      description: 'Get a list of returns.',
      operationId: 'listReturns',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/returns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createReturnHeaders,
    body: 'ReturnCreateRequest',
    response: {
      201: 'Return',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Return'],
      summary: 'create return',
      description: 'Create a return.',
      operationId: 'createReturn',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/returns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReturnParams,
    response: {
      200: 'Return',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Return'],
      summary: 'show return',
      description: 'Get a single return.',
      operationId: 'getReturn',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/simulations/cases/:id/resolve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resolveCaseSimulationParams,
    body: 'CaseResolveRequest',
    response: {
      202: 'Case',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      405: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Case'],
      summary: 'resolve case simulation',
      description: 'Resolve a simulated compliance case (sandbox only)',
      operationId: 'resolveCaseSimulation',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/simulations/incoming_payment_details/create_async', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createAsyncIncomingPaymentDetailHeaders,
    body: 'IncomingPaymentDetailCreateRequest',
    response: {
      202: 'IncomingPaymentDetail',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      405: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['IncomingPaymentDetail'],
      summary: 'create async incoming payment detail',
      description: 'Simulate Incoming Payment Detail',
      operationId: 'createAsyncIncomingPaymentDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/simulations/legal_entities/:id/update_status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLegalEntityStatusParams,
    body: 'LegalEntityUpdateStatusRequest',
    response: {
      202: 'LegalEntity',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      405: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LegalEntity'],
      summary: 'update legal entity status',
      description: 'Update Legal Entity Status (sandbox only)',
      operationId: 'updateLegalEntityStatus',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/transaction_line_items', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listTransactionLineItemsQuery,
    response: {
      200: ApiModel.listTransactionLineItemsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['TransactionLineItem'],
      summary: 'list transaction_line_items',
      operationId: 'listTransactionLineItems',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/transaction_line_items', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionLineItemCreateRequest',
    response: {
      201: 'TransactionLineItem',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['TransactionLineItem'],
      summary: 'create transaction line items',
      operationId: 'createTransactionLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/transaction_line_items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listTransactionLineItemParams,
    response: {
      200: 'TransactionLineItem',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['TransactionLineItem'],
      summary: 'get transaction line item',
      operationId: 'listTransactionLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/transaction_line_items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTransactionLineItemParams,
    response: {
      200: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['TransactionLineItem'],
      summary: 'delete transaction line item',
      operationId: 'deleteTransactionLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listTransactionsQuery,
    response: {
      200: ApiModel.listTransactionsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'list transactions',
      description: 'Get a list of all transactions.',
      operationId: 'listTransactions',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/transactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createTransactionHeaders,
    body: 'TransactionCreateRequest',
    response: {
      201: 'Transaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'create transaction',
      operationId: 'createTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTransactionParams,
    response: {
      200: 'Transaction',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'get transaction',
      description: 'Get details on a single transaction.',
      operationId: 'getTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/transactions/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTransactionParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'delete transaction',
      operationId: 'deleteTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/transactions/:transaction_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTransactionParams,
    body: 'TransactionUpdateRequest',
    response: {
      200: 'Transaction',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Transaction'],
      summary: 'update transaction',
      description: 'Update a single transaction.',
      operationId: 'updateTransaction',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/transactions/:transaction_id/line_items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listTransactionLineItemsNestedParams,
    query: ApiModel.listTransactionLineItemsNestedQuery,
    response: {
      200: ApiModel.listTransactionLineItemsNestedResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['TransactionLineItem'],
      summary: 'list transaction_line_items',
      description: 'This endpoint has been deprecated in favor of /api/transaction_line_items',
      operationId: 'listTransactionLineItemsNested',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/validations/routing_numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.validateRoutingNumberQuery,
    response: {
      200: 'RoutingNumberLookupRequest',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Validation'],
      summary: 'validate routing numbers',
      description:
        'Validates the routing number information supplied without creating a routing detail',
      operationId: 'validateRoutingNumber',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/virtual_account_settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listVirtualAccountSettingsQuery,
    response: {
      200: ApiModel.listVirtualAccountSettingsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccountSetting'],
      summary: 'list virtual_account_settings',
      description: 'List virtual account settings.',
      operationId: 'listVirtualAccountSettings',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/virtual_account_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VirtualAccountSettingCreateRequest',
    response: {
      201: 'VirtualAccountSetting',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccountSetting'],
      summary: 'create virtual_account_setting',
      description: 'Create a virtual account setting.',
      operationId: 'createVirtualAccountSetting',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/virtual_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listVirtualAccountsQuery,
    response: {
      200: ApiModel.listVirtualAccountsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccount'],
      summary: 'list virtual_accounts',
      description: 'Get a list of virtual accounts.',
      operationId: 'listVirtualAccounts',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/virtual_accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.createVirtualAccountHeaders,
    body: 'VirtualAccountCreateRequest',
    response: {
      201: 'VirtualAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      409: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccount'],
      summary: 'create virtual_account',
      operationId: 'createVirtualAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/virtual_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVirtualAccountParams,
    response: {
      200: 'VirtualAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccount'],
      summary: 'get virtual_account',
      operationId: 'getVirtualAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/virtual_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVirtualAccountParams,
    response: {
      200: 'VirtualAccount',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccount'],
      summary: 'delete virtual_account',
      operationId: 'deleteVirtualAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/virtual_accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVirtualAccountParams,
    body: 'VirtualAccountUpdateRequest',
    response: {
      200: 'VirtualAccount',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['VirtualAccount'],
      summary: 'update virtual_account',
      operationId: 'updateVirtualAccount',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/account_details', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAccountDetailsParams,
    query: ApiModel.listAccountDetailsQuery,
    response: {
      200: ApiModel.listAccountDetailsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountDetail'],
      summary: 'list account_details',
      description: 'Get a list of account details for a single internal or external account.',
      operationId: 'listAccountDetails',
      security: [{ basic_auth: [] }],
    },
  })
  .post(
    '/api/:documentable_type/:documentable_id/account_details',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createAccountDetailParams,
      headers: ApiModel.createAccountDetailHeaders,
      body: 'AccountDetailCreateRequest',
      response: {
        201: 'AccountDetail',
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        415: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['AccountDetail'],
        summary: 'create account_detail',
        description: 'Create an account detail for an external account.',
        operationId: 'createAccountDetail',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .get('/api/:documentable_type/:documentable_id/account_details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountDetailParams,
    response: {
      200: 'AccountDetail',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountDetail'],
      summary: 'get account_detail',
      description: 'Get a single account detail for a single internal or external account.',
      operationId: 'getAccountDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/:documentable_type/:documentable_id/account_details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAccountDetailParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['AccountDetail'],
      summary: 'delete account_detail',
      description: 'Delete a single account detail for an external account.',
      operationId: 'deleteAccountDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/routing_details', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listRoutingDetailsParams,
    query: ApiModel.listRoutingDetailsQuery,
    response: {
      200: ApiModel.listRoutingDetailsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['RoutingDetail'],
      summary: 'list routing_details',
      description: 'Get a list of routing details for a single internal or external account.',
      operationId: 'listRoutingDetails',
      security: [{ basic_auth: [] }],
    },
  })
  .post(
    '/api/:documentable_type/:documentable_id/routing_details',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.createRoutingDetailParams,
      headers: ApiModel.createRoutingDetailHeaders,
      body: 'RoutingDetailCreateRequest',
      response: {
        201: 'RoutingDetail',
        400: 'ErrorMessage',
        401: 'ErrorMessage',
        403: 'ErrorMessage',
        404: 'ErrorMessage',
        415: 'ErrorMessage',
        422: 'ErrorMessage',
        429: t.Void(),
      },
      detail: {
        tags: ['RoutingDetail'],
        summary: 'create routing_detail',
        description: 'Create a routing detail for a single external account.',
        operationId: 'createRoutingDetail',
        security: [{ basic_auth: [] }],
      },
    },
  )
  .get('/api/:documentable_type/:documentable_id/routing_details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRoutingDetailParams,
    response: {
      200: 'RoutingDetail',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['RoutingDetail'],
      summary: 'get routing_detail',
      description: 'Get a single routing detail for a single internal or external account.',
      operationId: 'getRoutingDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .delete('/api/:documentable_type/:documentable_id/routing_details/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRoutingDetailParams,
    response: {
      204: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['RoutingDetail'],
      summary: 'delete routing_detail',
      description: 'Delete a routing detail for a single external account.',
      operationId: 'deleteRoutingDetail',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listDocumentsNestedParams,
    query: ApiModel.listDocumentsNestedQuery,
    response: {
      200: ApiModel.listDocumentsNestedResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'list documents - nested path (legacy)',
      description: 'Get a list of documents.',
      operationId: 'listDocumentsNested',
      security: [{ basic_auth: [] }],
    },
  })
  .post('/api/:documentable_type/:documentable_id/documents', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createDocumentNestedParams,
    headers: ApiModel.createDocumentNestedHeaders,
    body: ApiModel.createDocumentNestedBody,
    response: {
      201: 'Document',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'create document - nested path (legacy)',
      description: 'Create a document.',
      operationId: 'createDocumentNested',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/documents/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getDocumentNestedParams,
    response: {
      200: 'Document',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'get document - nested path (legacy)',
      description: 'Get an existing document.',
      operationId: 'getDocumentNested',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/documents/:id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.downloadDocumentNestedParams,
    response: {
      302: t.Void(),
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['Document'],
      summary: 'download document - nested path (legacy)',
      description: 'Download an existing document.',
      operationId: 'downloadDocumentNested',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/line_items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listLineItemsParams,
    query: ApiModel.listLineItemsQuery,
    response: {
      200: ApiModel.listLineItemsResponse200,
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LineItem'],
      summary: 'list line items',
      description: 'Get a list of line items',
      operationId: 'listLineItems',
      security: [{ basic_auth: [] }],
    },
  })
  .get('/api/:documentable_type/:documentable_id/line_items/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLineItemParams,
    response: {
      200: 'LineItem',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LineItem'],
      summary: 'get line item',
      description: 'Get a single line item',
      operationId: 'getLineItem',
      security: [{ basic_auth: [] }],
    },
  })
  .patch('/api/:documentable_type/:documentable_id/line_items/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLineItemParams,
    body: 'LineItemUpdateRequest',
    response: {
      200: 'LineItem',
      400: 'ErrorMessage',
      401: 'ErrorMessage',
      403: 'ErrorMessage',
      404: 'ErrorMessage',
      415: 'ErrorMessage',
      422: 'ErrorMessage',
      429: t.Void(),
    },
    detail: {
      tags: ['LineItem'],
      summary: 'update line item',
      operationId: 'updateLineItem',
      security: [{ basic_auth: [] }],
    },
  })
