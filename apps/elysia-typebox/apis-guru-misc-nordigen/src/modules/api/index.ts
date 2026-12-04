import { Elysia, t } from 'elysia'
import {
  AccountV2Schema,
  AccountV2StatusEnumSchema,
  AddressCountryEnumSchema,
  CreditorAccountSchema,
  CreditorAccountWriteSchema,
  CreditorAccountWriteRequestSchema,
  DebtorAccountWriteSchema,
  DebtorAccountWriteRequestSchema,
  EndUserAgreementSchema,
  EndUserAgreementRequestSchema,
  EnduserAcceptanceDetailsRequestSchema,
  ExecutionRuleEnumSchema,
  FrequencyEnumSchema,
  InstructedAmountSchema,
  InstructedAmountRequestSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentProductEnumSchema,
  PaymentReadSchema,
  PaymentStatusEnumSchema,
  PaymentTypeEnumSchema,
  PaymentWriteSchema,
  PaymentWriteRequestSchema,
  PeriodicPaymentSchema,
  PeriodicPaymentRequestSchema,
  RequisitionV2Schema,
  RequisitionV2RequestSchema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
  Status1c5EnumSchema,
  TypeEnumSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AccountV2: AccountV2Schema,
    AccountV2StatusEnum: AccountV2StatusEnumSchema,
    AddressCountryEnum: AddressCountryEnumSchema,
    CreditorAccount: CreditorAccountSchema,
    CreditorAccountWrite: CreditorAccountWriteSchema,
    CreditorAccountWriteRequest: CreditorAccountWriteRequestSchema,
    DebtorAccountWrite: DebtorAccountWriteSchema,
    DebtorAccountWriteRequest: DebtorAccountWriteRequestSchema,
    EndUserAgreement: EndUserAgreementSchema,
    EndUserAgreementRequest: EndUserAgreementRequestSchema,
    EnduserAcceptanceDetailsRequest: EnduserAcceptanceDetailsRequestSchema,
    ExecutionRuleEnum: ExecutionRuleEnumSchema,
    FrequencyEnum: FrequencyEnumSchema,
    InstructedAmount: InstructedAmountSchema,
    InstructedAmountRequest: InstructedAmountRequestSchema,
    Integration: IntegrationSchema,
    JWTObtainPairRequest: JWTObtainPairRequestSchema,
    JWTRefreshRequest: JWTRefreshRequestSchema,
    PaginatedCreditorAccountList: PaginatedCreditorAccountListSchema,
    PaginatedEndUserAgreementList: PaginatedEndUserAgreementListSchema,
    PaginatedPaymentReadList: PaginatedPaymentReadListSchema,
    PaginatedRequisitionV2List: PaginatedRequisitionV2ListSchema,
    PaymentProductEnum: PaymentProductEnumSchema,
    PaymentRead: PaymentReadSchema,
    PaymentStatusEnum: PaymentStatusEnumSchema,
    PaymentTypeEnum: PaymentTypeEnumSchema,
    PaymentWrite: PaymentWriteSchema,
    PaymentWriteRequest: PaymentWriteRequestSchema,
    PeriodicPayment: PeriodicPaymentSchema,
    PeriodicPaymentRequest: PeriodicPaymentRequestSchema,
    RequisitionV2: RequisitionV2Schema,
    RequisitionV2Request: RequisitionV2RequestSchema,
    SpectacularJWTObtain: SpectacularJWTObtainSchema,
    SpectacularJWTRefresh: SpectacularJWTRefreshSchema,
    SpectacularRequisitionV2: SpectacularRequisitionV2Schema,
    Status1c5Enum: Status1c5EnumSchema,
    TypeEnum: TypeEnumSchema,
  })
  .get('/api/v2/accounts/premium/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveAccountTransactionsV2Params,
    query: ApiModel.retrieveAccountTransactionsV2Query,
    response: {
      200: t.Void(),
      400: ApiModel.retrieveAccountTransactionsV2Response400,
      401: ApiModel.retrieveAccountTransactionsV2Response401,
      403: ApiModel.retrieveAccountTransactionsV2Response403,
      404: ApiModel.retrieveAccountTransactionsV2Response404,
      409: ApiModel.retrieveAccountTransactionsV2Response409,
      429: ApiModel.retrieveAccountTransactionsV2Response429,
      500: ApiModel.retrieveAccountTransactionsV2Response500,
      503: ApiModel.retrieveAccountTransactionsV2Response503,
    },
    detail: {
      tags: ['premium'],
      description: 'Access account premium transactions.',
      operationId: 'retrieve account transactions v2',
    },
  })
  .get('/api/v2/accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveAccountMetadataParams,
    response: {
      200: 'AccountV2',
      401: ApiModel.retrieveAccountMetadataResponse401,
      403: ApiModel.retrieveAccountMetadataResponse403,
      404: ApiModel.retrieveAccountMetadataResponse404,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Access account metadata.\n\nInformation about the account record, such as the processing status and IBAN.\n\nAccount status is recalculated based on the error count in the latest req.',
      operationId: 'retrieve account metadata',
    },
  })
  .get('/api/v2/accounts/:id/balances', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.accounts_balances_retrieveParams,
    response: {
      400: ApiModel.accounts_balances_retrieveResponse400,
      401: ApiModel.accounts_balances_retrieveResponse401,
      403: ApiModel.accounts_balances_retrieveResponse403,
      404: ApiModel.accounts_balances_retrieveResponse404,
      409: ApiModel.accounts_balances_retrieveResponse409,
      429: ApiModel.accounts_balances_retrieveResponse429,
      500: ApiModel.accounts_balances_retrieveResponse500,
      503: ApiModel.accounts_balances_retrieveResponse503,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Access account balances.\n\nBalances will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_balances_retrieve',
    },
  })
  .get('/api/v2/accounts/:id/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.accounts_details_retrieveParams,
    response: {
      400: ApiModel.accounts_details_retrieveResponse400,
      401: ApiModel.accounts_details_retrieveResponse401,
      403: ApiModel.accounts_details_retrieveResponse403,
      404: ApiModel.accounts_details_retrieveResponse404,
      409: ApiModel.accounts_details_retrieveResponse409,
      429: ApiModel.accounts_details_retrieveResponse429,
      500: ApiModel.accounts_details_retrieveResponse500,
      503: ApiModel.accounts_details_retrieveResponse503,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Access account details.\n\nAccount details will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_details_retrieve',
    },
  })
  .get('/api/v2/accounts/:id/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.accounts_transactions_retrieveParams,
    query: ApiModel.accounts_transactions_retrieveQuery,
    response: {
      400: ApiModel.accounts_transactions_retrieveResponse400,
      401: ApiModel.accounts_transactions_retrieveResponse401,
      403: ApiModel.accounts_transactions_retrieveResponse403,
      404: ApiModel.accounts_transactions_retrieveResponse404,
      409: ApiModel.accounts_transactions_retrieveResponse409,
      429: ApiModel.accounts_transactions_retrieveResponse429,
      500: ApiModel.accounts_transactions_retrieveResponse500,
      503: ApiModel.accounts_transactions_retrieveResponse503,
    },
    detail: {
      tags: ['accounts'],
      description:
        'Access account transactions.\n\nTransactions will be returned in Berlin Group PSD2 format.',
      operationId: 'accounts_transactions_retrieve',
    },
  })
  .get('/api/v2/agreements/enduser', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveAllEUAsForAnEndUserV2Query,
    response: {
      200: 'PaginatedEndUserAgreementList',
      401: ApiModel.retrieveAllEUAsForAnEndUserV2Response401,
      403: ApiModel.retrieveAllEUAsForAnEndUserV2Response403,
      404: ApiModel.retrieveAllEUAsForAnEndUserV2Response404,
    },
    detail: {
      tags: ['agreements'],
      description: 'Retrieve all end user agreements belonging to the company',
      operationId: 'retrieve all EUAs for an end user v2',
    },
  })
  .post('/api/v2/agreements/enduser', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EndUserAgreementRequest',
    response: {
      201: 'EndUserAgreement',
      400: ApiModel.createEUAV2Response400,
      401: ApiModel.createEUAV2Response401,
      403: ApiModel.createEUAV2Response403,
    },
    detail: {
      tags: ['agreements'],
      description: 'Create an end user agreement',
      operationId: 'create EUA v2',
    },
  })
  .get('/api/v2/agreements/enduser/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveEUAByIdV2Params,
    response: {
      200: 'EndUserAgreement',
      400: ApiModel.retrieveEUAByIdV2Response400,
      401: ApiModel.retrieveEUAByIdV2Response401,
      403: ApiModel.retrieveEUAByIdV2Response403,
      404: ApiModel.retrieveEUAByIdV2Response404,
    },
    detail: {
      tags: ['agreements'],
      description: 'Retrieve end user agreement by ID',
      operationId: 'retrieve EUA by id v2',
    },
  })
  .delete('/api/v2/agreements/enduser/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteEUAByIdV2Params,
    response: {
      400: ApiModel.deleteEUAByIdV2Response400,
      401: ApiModel.deleteEUAByIdV2Response401,
      403: ApiModel.deleteEUAByIdV2Response403,
      404: ApiModel.deleteEUAByIdV2Response404,
    },
    detail: {
      tags: ['agreements'],
      description: 'Delete an end user agreement',
      operationId: 'delete EUA by id v2',
    },
  })
  .put('/api/v2/agreements/enduser/:id/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptEUAParams,
    body: 'EnduserAcceptanceDetailsRequest',
    response: {
      200: 'EndUserAgreement',
      400: ApiModel.acceptEUAResponse400,
      401: ApiModel.acceptEUAResponse401,
      403: ApiModel.acceptEUAResponse403,
      404: ApiModel.acceptEUAResponse404,
      405: ApiModel.acceptEUAResponse405,
    },
    detail: {
      tags: ['agreements'],
      description: 'Accept an end-user agreement via the API',
      operationId: 'accept EUA',
    },
  })
  .get('/api/v2/institutions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryQuery,
    response: {
      200: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryResponse200,
      400: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryResponse400,
      401: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryResponse401,
      403: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryResponse403,
      404: ApiModel.retrieveAllSupportedInstitutionsInAGivenCountryResponse404,
    },
    detail: {
      tags: ['institutions'],
      description: 'List all available institutions',
      operationId: 'retrieve all supported Institutions in a given country',
    },
  })
  .get('/api/v2/institutions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrieveInstitutionParams,
    response: {
      200: 'Integration',
      401: ApiModel.retrieveInstitutionResponse401,
      403: ApiModel.retrieveInstitutionResponse403,
      404: ApiModel.retrieveInstitutionResponse404,
    },
    detail: {
      tags: ['institutions'],
      description: 'Get details about a specific Institution',
      operationId: 'retrieve institution',
    },
  })
  .get('/api/v2/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listPaymentsQuery,
    response: {
      200: 'PaginatedPaymentReadList',
      400: ApiModel.listPaymentsResponse400,
      401: ApiModel.listPaymentsResponse401,
      403: ApiModel.listPaymentsResponse403,
    },
    detail: {
      tags: ['payments'],
      description: 'Retrieve all payments belonging to the company',
      operationId: 'list payments',
    },
  })
  .post('/api/v2/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentWriteRequest',
    response: {
      201: 'PaymentWrite',
      400: ApiModel.createPaymentResponse400,
      401: ApiModel.createPaymentResponse401,
      403: ApiModel.createPaymentResponse403,
    },
    detail: { tags: ['payments'], description: 'Create payment', operationId: 'create payment' },
  })
  .get('/api/v2/payments/account', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.retrieveAllPaymentCreditorAccountsResponse200,
      400: ApiModel.retrieveAllPaymentCreditorAccountsResponse400,
      401: ApiModel.retrieveAllPaymentCreditorAccountsResponse401,
      403: ApiModel.retrieveAllPaymentCreditorAccountsResponse403,
    },
    detail: {
      tags: ['payments'],
      description: 'Retrieve all payment creditor accounts',
      operationId: 'retrieve all payment creditor accounts',
    },
  })
  .get('/api/v2/payments/creditors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.payments_creditors_listQuery,
    response: { 200: 'PaginatedCreditorAccountList' },
    detail: {
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_list',
    },
  })
  .post('/api/v2/payments/creditors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreditorAccountWriteRequest',
    response: { 201: 'CreditorAccountWrite' },
    detail: {
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_create',
    },
  })
  .get('/api/v2/payments/creditors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.payments_creditors_retrieveParams,
    response: { 200: 'CreditorAccount' },
    detail: {
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_retrieve',
    },
  })
  .delete('/api/v2/payments/creditors/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.payments_creditors_destroyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['payments'],
      description: 'API endpoints related to creditor accounts.',
      operationId: 'payments_creditors_destroy',
    },
  })
  .get('/api/v2/payments/fields/:institution_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listMinimumRequiredFieldsForInstitutionParams,
    response: {
      200: ApiModel.listMinimumRequiredFieldsForInstitutionResponse200,
      400: ApiModel.listMinimumRequiredFieldsForInstitutionResponse400,
      401: ApiModel.listMinimumRequiredFieldsForInstitutionResponse401,
      403: ApiModel.listMinimumRequiredFieldsForInstitutionResponse403,
    },
    detail: {
      tags: ['payments'],
      description: 'List minimum required fields for institution',
      operationId: 'list minimum required fields for institution',
    },
  })
  .get('/api/v2/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retrievePaymentParams,
    response: {
      200: 'PaymentRead',
      400: ApiModel.retrievePaymentResponse400,
      401: ApiModel.retrievePaymentResponse401,
      403: ApiModel.retrievePaymentResponse403,
      404: ApiModel.retrievePaymentResponse404,
    },
    detail: {
      tags: ['payments'],
      description: 'Retrieve payment',
      operationId: 'retrieve payment',
    },
  })
  .delete('/api/v2/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePeriodicPaymentParams,
    response: {
      200: ApiModel.deletePeriodicPaymentResponse200,
      400: ApiModel.deletePeriodicPaymentResponse400,
      401: ApiModel.deletePeriodicPaymentResponse401,
      403: ApiModel.deletePeriodicPaymentResponse403,
      404: ApiModel.deletePeriodicPaymentResponse404,
      409: ApiModel.deletePeriodicPaymentResponse409,
    },
    detail: {
      tags: ['payments'],
      description: 'Delete periodic payment',
      operationId: 'delete periodic payment',
    },
  })
  .get('/api/v2/requisitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.retrieveAllRequisitionsQuery,
    response: {
      200: 'PaginatedRequisitionV2List',
      400: ApiModel.retrieveAllRequisitionsResponse400,
      401: ApiModel.retrieveAllRequisitionsResponse401,
      403: ApiModel.retrieveAllRequisitionsResponse403,
      404: ApiModel.retrieveAllRequisitionsResponse404,
    },
    detail: {
      tags: ['requisitions'],
      description: 'Retrieve all requisitions belonging to the company',
      operationId: 'retrieve all requisitions',
    },
  })
  .post('/api/v2/requisitions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RequisitionV2Request',
    response: {
      201: 'SpectacularRequisitionV2',
      400: ApiModel.requisitionCreatedResponse400,
      401: ApiModel.requisitionCreatedResponse401,
      403: ApiModel.requisitionCreatedResponse403,
      404: ApiModel.requisitionCreatedResponse404,
    },
    detail: {
      tags: ['requisitions'],
      description: 'Create a new requisition',
      operationId: 'requisition created',
    },
  })
  .get('/api/v2/requisitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requisitionByIdParams,
    response: {
      200: 'RequisitionV2',
      400: ApiModel.requisitionByIdResponse400,
      401: ApiModel.requisitionByIdResponse401,
      403: ApiModel.requisitionByIdResponse403,
      404: ApiModel.requisitionByIdResponse404,
    },
    detail: {
      tags: ['requisitions'],
      description: 'Retrieve a requisition by ID',
      operationId: 'requisition by id',
    },
  })
  .delete('/api/v2/requisitions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRequisitionByIdV2Params,
    response: {
      400: ApiModel.deleteRequisitionByIdV2Response400,
      401: ApiModel.deleteRequisitionByIdV2Response401,
      403: ApiModel.deleteRequisitionByIdV2Response403,
      404: ApiModel.deleteRequisitionByIdV2Response404,
    },
    detail: {
      tags: ['requisitions'],
      description: 'Delete requisition and its end user agreement',
      operationId: 'delete requisition by id v2',
    },
  })
  .post('/api/v2/token/new', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JWTObtainPairRequest',
    response: {
      200: 'SpectacularJWTObtain',
      401: ApiModel.JWTObtainResponse401,
      403: ApiModel.JWTObtainResponse403,
    },
    detail: { tags: ['token'], description: 'Obtain JWT pair', operationId: 'JWT Obtain' },
  })
  .post('/api/v2/token/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'JWTRefreshRequest',
    response: {
      200: 'SpectacularJWTRefresh',
      401: ApiModel.JWTRefreshResponse401,
      403: ApiModel.JWTRefreshResponse403,
    },
    detail: { tags: ['token'], description: 'Refresh access token', operationId: 'JWT Refresh' },
  })
