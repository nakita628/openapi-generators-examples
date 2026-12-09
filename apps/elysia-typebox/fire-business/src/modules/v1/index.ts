import { Elysia, t } from 'elysia'
import {
  AccessTokenSchema,
  AccountSchema,
  AliasSchema,
  ApiErrorSchema,
  AppCreatedSchema,
  ApplicationSchema,
  AspspSchema,
  AuthenticationDataSchema,
  BatchSchema,
  BatchApproverSchema,
  BatchItemBankTransferSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  BatchItemDetailsSchema,
  BatchItemInternalTransferSchema,
  BatchRequestSchema,
  CardSchema,
  CurrencySchema,
  DirectDebitSchema,
  DirectDebitDetailsSchema,
  FxTradeSchema,
  MandateSchema,
  MobileApplicationSchema,
  NewAccountSchema,
  NewApiApplicationSchema,
  NewBatchSchema,
  NewBatchItemResponseSchema,
  NewBatchResponseSchema,
  NewCardSchema,
  NewCardResponseSchema,
  NewPaymentRequestSchema,
  OrderDetailsSchema,
  PayeeSchema,
  PayeeCheckSchema,
  PaymentRequestSchema,
  PaymentRequestResponseSchema,
  PermissionSchema,
  ProprietarySchemeDetailsSchema,
  RelatedCardSchema,
  RelatedPartySchema,
  RelatedPartyCardPaymentSchema,
  RelatedPartyExternalAccountSchema,
  RelatedPartyFireAccountSchema,
  RelatedPartyPayeeSchema,
  TransactionSchema,
  UserSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessToken: AccessTokenSchema,
    Account: AccountSchema,
    Alias: AliasSchema,
    ApiError: ApiErrorSchema,
    AppCreated: AppCreatedSchema,
    Application: ApplicationSchema,
    Aspsp: AspspSchema,
    AuthenticationData: AuthenticationDataSchema,
    Batch: BatchSchema,
    BatchApprover: BatchApproverSchema,
    BatchItemBankTransfer: BatchItemBankTransferSchema,
    BatchItemBankTransferMode1: BatchItemBankTransferMode1Schema,
    BatchItemBankTransferMode2: BatchItemBankTransferMode2Schema,
    BatchItemDetails: BatchItemDetailsSchema,
    BatchItemInternalTransfer: BatchItemInternalTransferSchema,
    BatchRequest: BatchRequestSchema,
    Card: CardSchema,
    Currency: CurrencySchema,
    DirectDebit: DirectDebitSchema,
    DirectDebitDetails: DirectDebitDetailsSchema,
    FxTrade: FxTradeSchema,
    Mandate: MandateSchema,
    MobileApplication: MobileApplicationSchema,
    NewAccount: NewAccountSchema,
    NewApiApplication: NewApiApplicationSchema,
    NewBatch: NewBatchSchema,
    NewBatchItemResponse: NewBatchItemResponseSchema,
    NewBatchResponse: NewBatchResponseSchema,
    NewCard: NewCardSchema,
    NewCardResponse: NewCardResponseSchema,
    NewPaymentRequest: NewPaymentRequestSchema,
    OrderDetails: OrderDetailsSchema,
    Payee: PayeeSchema,
    PayeeCheck: PayeeCheckSchema,
    PaymentRequest: PaymentRequestSchema,
    PaymentRequestResponse: PaymentRequestResponseSchema,
    Permission: PermissionSchema,
    ProprietarySchemeDetails: ProprietarySchemeDetailsSchema,
    RelatedCard: RelatedCardSchema,
    RelatedParty: RelatedPartySchema,
    RelatedPartyCardPayment: RelatedPartyCardPaymentSchema,
    RelatedPartyExternalAccount: RelatedPartyExternalAccountSchema,
    RelatedPartyFireAccount: RelatedPartyFireAccountSchema,
    RelatedPartyPayee: RelatedPartyPayeeSchema,
    Transaction: TransactionSchema,
    User: UserSchema,
  })
  .post('/v1/apps/accesstokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticationData',
    response: {
      201: 'AccessToken',
      400: V1Model.authenticateResponse400,
      401: V1Model.authenticateResponse401,
      403: V1Model.authenticateResponse403,
    },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate with the API',
      description:
        'This endpoint is needed to generate your access token. Access to the API is by Bearer Access Tokens. These are valid for 15 minutes. You can have multiple Access Tokens active at the same time if needed. See the [Guide to Authentication](/docs/authentication) for full details.',
      operationId: 'authenticate',
    },
  })
  .get('/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getAccountsResponse200,
      400: V1Model.getAccountsResponse400,
      401: V1Model.getAccountsResponse401,
      403: V1Model.getAccountsResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      operationId: 'getAccounts',
    },
  })
  .post('/v1/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewAccount',
    response: {
      201: 'Account',
      400: V1Model.addAccountResponse400,
      401: V1Model.addAccountResponse401,
      403: V1Model.addAccountResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Create a new Fire Account.',
      description:
        'This endpoint will create a new Fire account on your profile. You will need to enable PERM_BUSINESS_POST_ACCOUNTS to use this endpoint.\n\n**Please note there is a charge associated with creating a new account.**\n',
      operationId: 'addAccount',
    },
  })
  .get('/v1/accounts/:ican', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getAccountByIdParams,
    response: {
      200: 'Account',
      400: V1Model.getAccountByIdResponse400,
      401: V1Model.getAccountByIdResponse401,
      403: V1Model.getAccountByIdResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Get details of an account',
      description:
        'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
      operationId: 'getAccountById',
    },
  })
  .get('/v1/cards', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getListofCardsResponse200,
      400: V1Model.getListofCardsResponse400,
      401: V1Model.getListofCardsResponse401,
      403: V1Model.getListofCardsResponse403,
    },
    detail: {
      tags: ['Debit Cards'],
      summary: 'List debit cards',
      description:
        'This endpoint returns a list of cards related to your Fire account. You will need to enable PERM_BUSINESS_GET_CARDS to use this endpoint.',
      operationId: 'getListofCards',
    },
  })
  .post('/v1/cards', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewCard',
    response: {
      200: 'NewCardResponse',
      400: V1Model.createNewCardResponse400,
      401: V1Model.createNewCardResponse401,
      403: V1Model.createNewCardResponse403,
    },
    detail: {
      tags: ['Debit Cards'],
      summary: 'Create a new Fire debit card',
      description:
        'This endpoint allows you to create a debit card to be linked to your Fire account. You can create multiple debit cards which can be linked to your Fire accounts. You will need to enable PERM_BUSINESS_POST_CARDS to use this endpoint.',
      operationId: 'createNewCard',
    },
  })
  .get('/v1/me/cards/:cardId/transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getListofCardTransactionsParams,
    query: V1Model.getListofCardTransactionsQuery,
    response: {
      200: V1Model.getListofCardTransactionsResponse200,
      400: V1Model.getListofCardTransactionsResponse400,
      401: V1Model.getListofCardTransactionsResponse401,
      403: V1Model.getListofCardTransactionsResponse403,
    },
    detail: {
      tags: ['Debit Cards'],
      summary: 'Get a list of debit card transactions',
      description:
        'This endpoint returns a list of cards transactions related to your Fire card. You will need to enable PERM_BUSINESS_GET_MY_CARD_TRANSACTIONS to use this endpoint.',
      operationId: 'getListofCardTransactions',
    },
  })
  .post('/v1/me/cards/:cardId/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.blockCardParams,
    response: {
      204: t.Void(),
      400: V1Model.blockCardResponse400,
      401: V1Model.blockCardResponse401,
      403: V1Model.blockCardResponse403,
    },
    detail: {
      tags: ['Debit Cards'],
      summary: 'Block a Fire debit card',
      description:
        'This endpoint allows you to block a card on your Fire account. This updates the status of an existing card to block which prevents any transactions being carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_BLOCK to use this endpoint.',
      operationId: 'blockCard',
    },
  })
  .post('/v1/me/cards/:cardId/unblock', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.unblockCardParams,
    response: {
      204: t.Void(),
      400: V1Model.unblockCardResponse400,
      401: V1Model.unblockCardResponse401,
      403: V1Model.unblockCardResponse403,
    },
    detail: {
      tags: ['Debit Cards'],
      summary: 'Unblock a Fire debit card',
      description:
        'This endpoint updates status of an existing card to unblock which means that transactions can be carried out with that card. You will need to enable PERM_BUSINESS_POST_MY_CARD_UNBLOCK to use this endpoint.',
      operationId: 'unblockCard',
    },
  })
  .post('/v1/paymentrequests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewPaymentRequest',
    response: {
      201: 'PaymentRequestResponse',
      400: V1Model.newPaymentRequestResponse400,
      401: V1Model.newPaymentRequestResponse401,
      403: V1Model.newPaymentRequestResponse403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Create a payment request',
      description:
        'This endpoint creates a new Open Banking Payment request. A code is returned that can be shared to your customers as a URL by any channel you wish. See our [Guide to Fire Open Payments](/docs/fire-open-payments) for more details. You will need to enable PERM_BUSINESS_POST_PAYMENT_REQUEST to use this endpoint. \n',
      operationId: 'newPaymentRequest',
    },
  })
  .get('/v1/paymentrequests/:paymentRequestCode', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPaymentRequestDetailsParams,
    response: {
      200: 'PaymentRequest',
      400: V1Model.getPaymentRequestDetailsResponse400,
      401: V1Model.getPaymentRequestDetailsResponse401,
      403: V1Model.getPaymentRequestDetailsResponse403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get payment request details',
      description:
        'This endpoint will retrieve the details of an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST to use this endpoint.\n',
      operationId: 'getPaymentRequestDetails',
    },
  })
  .get('/v1/aspsps', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getListOfAspspsQuery,
    response: {
      200: V1Model.getListOfAspspsResponse200,
      400: V1Model.getListOfAspspsResponse400,
      401: V1Model.getListOfAspspsResponse401,
      403: V1Model.getListOfAspspsResponse403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get list of ASPSPs / Banks',
      description:
        'This endpoint will return all ASPSPs (Account Servicing Payment Service Provider) / banks available to you for open banking payments. The list can be filtered by currency. You will need to enable PERM_BUSINESS_GET_ASPSPS to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      operationId: 'getListOfAspsps',
    },
  })
  .get('/v1/users', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getUsersResponse200,
      400: V1Model.getUsersResponse400,
      401: V1Model.getUsersResponse401,
      403: V1Model.getUsersResponse403,
    },
    detail: {
      tags: ['Profile Management'],
      summary: 'List all users',
      description:
        'This endpoint will retrieve the details of all Fire users on your account. You will need to enable PERM_BUSINESS_GET_USERS to use this endpoint.',
      operationId: 'getUsers',
    },
  })
  .get('/v1/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getUserParams,
    response: {
      200: 'User',
      400: V1Model.getUserResponse400,
      401: V1Model.getUserResponse401,
      403: V1Model.getUserResponse403,
    },
    detail: {
      tags: ['Profile Management'],
      summary: 'Get the details of a user',
      description:
        'This endpoint will retrieve the details of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER to use this endpoint.',
      operationId: 'getUser',
    },
  })
  .get('/v1/apps', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getApiApplicationsResponse200,
      400: V1Model.getApiApplicationsResponse400,
      401: V1Model.getApiApplicationsResponse401,
      403: V1Model.getApiApplicationsResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'List all API applications',
      description:
        'This endpoint returns a list of API applications created under your Fire account. You will need to enable PERM_BUSINESS_GET_APPS to use this endpoint.',
      operationId: 'getApiApplications',
    },
  })
  .post('/v1/apps', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewApiApplication',
    response: {
      201: 'AppCreated',
      400: V1Model.createApiApplicationResponse400,
      401: V1Model.createApiApplicationResponse401,
      403: V1Model.createApiApplicationResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'Create an API Application',
      description:
        'This endpoint will create a new API Application on your Fire account with your chosen specified permissions. Please note that if there is no batch approval permissions included, the approval fields must be set to null. You will need to enable PERM_BUSINESS_POST_APPS to use this endpoint.',
      operationId: 'createApiApplication',
    },
  })
  .get('/v1/apps/:applicationId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPermissionsParams,
    response: {
      200: V1Model.getPermissionsResponse200,
      400: V1Model.getPermissionsResponse400,
      401: V1Model.getPermissionsResponse401,
      403: V1Model.getPermissionsResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'List all permissions for an API application',
      description:
        'This endpoint will return all permissions you selected for a specific API application on your Fire account. You will need to enable PERM_BUSINESS_GET_APP_PERMISSIONS to use this endpoint.',
      operationId: 'getPermissions',
    },
  })
  .get('/v1/apps/permissions', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getAllPermissionsResponse200,
      400: V1Model.getAllPermissionsResponse400,
      401: V1Model.getAllPermissionsResponse401,
      403: V1Model.getAllPermissionsResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'List all permissions for API applications',
      description:
        'This endpoint will list all permissions available for any API application you have created on your Fire account. You will need to enable PERM_BUSINESS_GET_APPS_PERMISSIONS to use this endpoint.',
      operationId: 'getAllPermissions',
    },
  })
  .get('/v1/payees', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getPayeesQuery,
    response: {
      200: V1Model.getPayeesResponse200,
      400: V1Model.getPayeesResponse400,
      401: V1Model.getPayeesResponse401,
      403: V1Model.getPayeesResponse403,
    },
    detail: {
      tags: ['Payees'],
      summary: 'List payees',
      description:
        'This endpoint will return all payees on your account. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCES to use this endpoint.\n',
      operationId: 'getPayees',
    },
  })
  .get('/v1/payees/:payeeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPayeeDetailsParams,
    response: {
      200: 'Payee',
      400: V1Model.getPayeeDetailsResponse400,
      401: V1Model.getPayeeDetailsResponse401,
      403: V1Model.getPayeeDetailsResponse403,
    },
    detail: {
      tags: ['Payees'],
      summary: 'Get details of a payee',
      description:
        'This endpoint will retrieve the details of a specific payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE to use this endpoint.\n',
      operationId: 'getPayeeDetails',
    },
  })
  .get('/v1/payees/:payeeId/transactions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getPayeeTransactionsParams,
    response: {
      200: V1Model.getPayeeTransactionsResponse200,
      400: V1Model.getPayeeTransactionsResponse400,
      401: V1Model.getPayeeTransactionsResponse401,
      403: V1Model.getPayeeTransactionsResponse403,
    },
    detail: {
      tags: ['Payees'],
      summary: 'List transaction for a payee account',
      description:
        'This endpoint retrieves the list of transactions and transaction information associated with a payee. You will need to enable PERM_BUSINESS_GET_FUNDING_SOURCE_TRANSACTIONS to use this endpoint.\n',
      operationId: 'getPayeeTransactions',
    },
  })
  .get('/v1/directdebits', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDirectDebitsForMandateUuidQuery,
    response: {
      200: V1Model.getDirectDebitsForMandateUuidResponse200,
      400: V1Model.getDirectDebitsForMandateUuidResponse400,
      401: V1Model.getDirectDebitsForMandateUuidResponse401,
      403: V1Model.getDirectDebitsForMandateUuidResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'List all direct debits',
      description:
        'This endpoint will retrieve all direct debit payments associated with a direct debit mandate. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBITS to use this endpoint.\n',
      operationId: 'getDirectDebitsForMandateUuid',
    },
  })
  .get('/v1/directdebits/:directDebitUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDirectDebitByUuidParams,
    response: {
      200: 'DirectDebit',
      400: V1Model.getDirectDebitByUuidResponse400,
      401: V1Model.getDirectDebitByUuidResponse401,
      403: V1Model.getDirectDebitByUuidResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get the details of a direct debit',
      description:
        'This endpoint will retrieve all details of a single direct debit collection/payment, whether successful or not. You will need to enable PERM_BUSINESS_GET_DIRECT_DEBIT to use this endpoint.\n',
      operationId: 'getDirectDebitByUuid',
    },
  })
  .post('/v1/directdebits/:directDebitUuid/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.rejectDirectDebitParams,
    response: {
      204: t.Void(),
      400: V1Model.rejectDirectDebitResponse400,
      401: V1Model.rejectDirectDebitResponse401,
      403: V1Model.rejectDirectDebitResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Reject a direct debit',
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED. You will need to enable PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT to use this endpoint.\n',
      operationId: 'rejectDirectDebit',
    },
  })
  .get('/v1/mandates', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.getDirectDebitMandatesResponse200,
      400: V1Model.getDirectDebitMandatesResponse400,
      401: V1Model.getDirectDebitMandatesResponse401,
      403: V1Model.getDirectDebitMandatesResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'List all direct debit mandates',
      description:
        'This endpoint will list all mandates on your Fire account. You will need to enable PERM_BUSINESS_GET_MANDATES to use this endpoint.\n',
      operationId: 'getDirectDebitMandates',
    },
  })
  .get('/v1/mandates/:mandateUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getMandateParams,
    response: {
      200: 'Mandate',
      400: V1Model.getMandateResponse400,
      401: V1Model.getMandateResponse401,
      403: V1Model.getMandateResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Get the details of a direct debit mandate',
      description:
        'This endpoint will allow you to retrieve all details for a direct debit mandate. You will need to enable PERM_BUSINESS_GET_MANDATE to use this endpoint.\n',
      operationId: 'getMandate',
    },
  })
  .put('/v1/mandates/:mandateUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateMandateAliasParams,
    body: 'Alias',
    response: {
      204: t.Void(),
      400: V1Model.updateMandateAliasResponse400,
      401: V1Model.updateMandateAliasResponse401,
      403: V1Model.updateMandateAliasResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Update direct debit mandate alias',
      description:
        'This endpoint allows you to update Direct Debit Mandate Alias. You will need to enable PERM_BUSINESS_PUT_MANDATE to use this endpoint.\n',
      operationId: 'updateMandateAlias',
    },
  })
  .post('/v1/mandates/:mandateUuid/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelMandateByUuidParams,
    response: {
      204: t.Void(),
      400: V1Model.cancelMandateByUuidResponse400,
      401: V1Model.cancelMandateByUuidResponse401,
      403: V1Model.cancelMandateByUuidResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Cancel a direct debit mandate',
      description:
        'This endpoint allows you to cancel a direct debit mandate. You will need to enable PERM_BUSINESS_POST_MANDATE_CANCEL to use this endpoint.\n',
      operationId: 'cancelMandateByUuid',
    },
  })
  .post('/v1/mandates/:mandateUuid/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.activateMandateParams,
    response: {
      204: t.Void(),
      400: V1Model.activateMandateResponse400,
      401: V1Model.activateMandateResponse401,
      403: V1Model.activateMandateResponse403,
    },
    detail: {
      tags: ['Direct Debits'],
      summary: 'Activate a direct debit mandate',
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled. You will need to enable PERM_BUSINESS_POST_MANDATE_ACTIVATE to use this endpoint.\n',
      operationId: 'activateMandate',
    },
  })
  .get('/v1/batches', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.getBatchesQuery,
    response: {
      200: V1Model.getBatchesResponse200,
      400: V1Model.getBatchesResponse400,
      401: V1Model.getBatchesResponse401,
      403: V1Model.getBatchesResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List all batches',
      description:
        'This endpoint will return a list of batches with the specified types and statuses. You will need to enable PERM_BUSINESS_GET_BATCHES to use this endpoint.\n',
      operationId: 'getBatches',
    },
  })
  .post('/v1/batches', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NewBatch',
    response: {
      200: 'NewBatchResponse',
      400: V1Model.createBatchPaymentResponse400,
      401: V1Model.createBatchPaymentResponse401,
      403: V1Model.createBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Create a new batch',
      description:
        'This endpoint will create a new batch. This opens a new batch container to hold specific transaction types in a certain currency. You will need to enable PERM_BUSINESS_POST_BATCHES to use this endpoint.\n',
      operationId: 'createBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid/internaltransfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getItemsBatchInternalTrasnferParams,
    query: V1Model.getItemsBatchInternalTrasnferQuery,
    response: {
      200: V1Model.getItemsBatchInternalTrasnferResponse200,
      400: V1Model.getItemsBatchInternalTrasnferResponse400,
      401: V1Model.getItemsBatchInternalTrasnferResponse401,
      403: V1Model.getItemsBatchInternalTrasnferResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List items for an internal transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNALTRANSFERS to use this endpoint.',
      operationId: 'getItemsBatchInternalTrasnfer',
    },
  })
  .post('/v1/batches/:batchUuid/internaltransfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addInternalTransferBatchPaymentParams,
    body: V1Model.addInternalTransferBatchPaymentBody,
    response: {
      200: 'NewBatchItemResponse',
      400: V1Model.addInternalTransferBatchPaymentResponse400,
      401: V1Model.addInternalTransferBatchPaymentResponse401,
      403: V1Model.addInternalTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Add an internal transfer to a Batch',
      description:
        'This endpoint will add an internal transfer payment to an existing batch. Simply specify the source account, destination account, amount and a reference. You will need to enable PERM_BUSINESS_POST_BATCH_INTERNALTRANSFERS to use this endpoint.',
      operationId: 'addInternalTransferBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid/banktransfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getItemsBatchBankTransferParams,
    query: V1Model.getItemsBatchBankTransferQuery,
    response: {
      200: V1Model.getItemsBatchBankTransferResponse200,
      400: V1Model.getItemsBatchBankTransferResponse400,
      401: V1Model.getItemsBatchBankTransferResponse401,
      403: V1Model.getItemsBatchBankTransferResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List items for a bank transfer batch',
      description:
        'This endpoint returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_BANKTRANSFERS to use this endpoint.',
      operationId: 'getItemsBatchBankTransfer',
    },
  })
  .post('/v1/batches/:batchUuid/banktransfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.addBankTransferBatchPaymentParams,
    body: V1Model.addBankTransferBatchPaymentBody,
    response: {
      200: 'NewBatchItemResponse',
      400: V1Model.addBankTransferBatchPaymentResponse400,
      401: V1Model.addBankTransferBatchPaymentResponse401,
      403: V1Model.addBankTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Add a bank transfer to a batch',
      description:
        'This endpoint will add a new bank transfer payment to a batch. There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\nYou will need to enable PERM_BUSINESS_POST_BATCH_BANKTRANSFERS to use this endpoint.\n',
      operationId: 'addBankTransferBatchPayment',
    },
  })
  .delete('/v1/batches/:batchUuid/internaltransfers/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteInternalTransferBatchPaymentParams,
    response: {
      200: t.Void(),
      400: V1Model.deleteInternalTransferBatchPaymentResponse400,
      401: V1Model.deleteInternalTransferBatchPaymentResponse401,
      403: V1Model.deleteInternalTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Remove an internal transfer from a batch',
      description:
        'This endpoint will remove a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNALTRANSFERS to use this endpoint.',
      operationId: 'deleteInternalTransferBatchPayment',
    },
  })
  .delete('/v1/batches/:batchUuid/banktransfers/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteBankTransferBatchPaymentParams,
    response: {
      200: t.Void(),
      400: V1Model.deleteBankTransferBatchPaymentResponse400,
      401: V1Model.deleteBankTransferBatchPaymentResponse401,
      403: V1Model.deleteBankTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Remove a bank transfer from a batch',
      description:
        'This endpoint will remove a payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_BANKTRANSFERS to use this endpoint.',
      operationId: 'deleteBankTransferBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getDetailsSingleBatchParams,
    response: {
      200: 'Batch',
      400: V1Model.getDetailsSingleBatchResponse400,
      401: V1Model.getDetailsSingleBatchResponse401,
      403: V1Model.getDetailsSingleBatchResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Get the details of a batch',
      description:
        'This endpoint will return the details of the batch specified in the API endpoint - {batchUuid}. You will need to enable PERM_BUSINESS_GET_BATCH to use this endpoint.',
      operationId: 'getDetailsSingleBatch',
    },
  })
  .put('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.submitBatchParams,
    response: {
      204: t.Void(),
      400: V1Model.submitBatchResponse400,
      401: V1Model.submitBatchResponse401,
      403: V1Model.submitBatchResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Submit a batch',
      description:
        'This endpoint allows you to submit a batch (for approval in the case of a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** or **INTERNATIONAL_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state. You will need to enable PERM_BUSINESS_PUT_BATCH to use this endpoint.\n',
      operationId: 'submitBatch',
    },
  })
  .delete('/v1/batches/:batchUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.cancelBatchPaymentParams,
    response: {
      200: t.Void(),
      400: V1Model.cancelBatchPaymentResponse400,
      401: V1Model.cancelBatchPaymentResponse401,
      403: V1Model.cancelBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Cancel a batch',
      description:
        'This endpoint will cancel a batch from being processed. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH to use this endpoint.',
      operationId: 'cancelBatchPayment',
    },
  })
  .get('/v1/batches/:batchUuid/approvals', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getListofApproversForBatchParams,
    response: {
      200: 'BatchApprover',
      400: V1Model.getListofApproversForBatchResponse400,
      401: V1Model.getListofApproversForBatchResponse401,
      403: V1Model.getListofApproversForBatchResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List approvals for a batch',
      description:
        'This endpoint will return a list of the approvers for the selected batch. You will need to enable PERM_BUSINESS_GET_BATCH_APPROVALS to use this endpoint.',
      operationId: 'getListofApproversForBatch',
    },
  })
