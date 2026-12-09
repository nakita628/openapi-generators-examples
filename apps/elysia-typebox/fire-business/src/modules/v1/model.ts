import { t, type UnwrapSchema } from 'elysia'
import {
  AccountSchema,
  ApiErrorSchema,
  ApplicationSchema,
  AspspSchema,
  BatchItemBankTransferSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  BatchItemInternalTransferSchema,
  BatchRequestSchema,
  CardSchema,
  DirectDebitSchema,
  MandateSchema,
  PayeeSchema,
  PermissionSchema,
  TransactionSchema,
  UserSchema,
} from '../../components/schemas'

export const V1Model = {
  authenticateResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  authenticateResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  authenticateResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountsResponse200: t.Object(
    { accounts: t.Optional(t.Array(AccountSchema)) },
    { title: 'accounts' },
  ),
  getAccountsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addAccountResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addAccountResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addAccountResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdParams: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getAccountByIdResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardsResponse200: t.Object(
    { cards: t.Optional(t.Array(CardSchema)) },
    { title: 'cards' },
  ),
  getListofCardsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createNewCardResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createNewCardResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createNewCardResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardTransactionsParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to retrieve the associated transactions',
    }),
  }),
  getListofCardTransactionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of records to return',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The page of records to return',
      }),
    ),
  }),
  getListofCardTransactionsResponse200: t.Array(
    t.Object(
      {
        total: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'The total number of card transactions in the list.',
          }),
        ),
        dateRangeTo: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1547744156603,
            description: 'milisecond timestamp of date range to value.',
          }),
        ),
        transactions: t.Optional(t.Array(TransactionSchema)),
      },
      { title: 'transactionsv1' },
    ),
  ),
  getListofCardTransactionsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardTransactionsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofCardTransactionsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  blockCardParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to block',
    }),
  }),
  blockCardResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  blockCardResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  blockCardResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  unblockCardParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to unblock',
    }),
  }),
  unblockCardResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  unblockCardResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  unblockCardResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  newPaymentRequestResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  newPaymentRequestResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  newPaymentRequestResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestDetailsParams: t.Object({
    paymentRequestCode: t.String({
      example: '1234abcd',
      description: 'The unique 8-character code identifying the payment request.',
    }),
  }),
  getPaymentRequestDetailsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestDetailsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestDetailsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListOfAspspsQuery: t.Object({ currency: t.Optional(t.String()) }),
  getListOfAspspsResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The total number of ASPSPs in the list.',
        }),
      ),
      aspsps: t.Optional(t.Array(AspspSchema)),
    },
    { title: 'aspsps' },
  ),
  getListOfAspspsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListOfAspspsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListOfAspspsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUsersResponse200: t.Array(UserSchema),
  getUsersResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUsersResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUsersResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUserParams: t.Object({
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 14059,
      description: 'Lists a specific User',
    }),
  }),
  getUserResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUserResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUserResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getApiApplicationsResponse200: t.Object(
    { applications: t.Optional(t.Array(ApplicationSchema)) },
    { title: 'apiApplications' },
  ),
  getApiApplicationsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getApiApplicationsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getApiApplicationsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createApiApplicationResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createApiApplicationResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createApiApplicationResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPermissionsParams: t.Object({
    applicationId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number associated with the app to retrieve the associated permissions',
    }),
  }),
  getPermissionsResponse200: t.Object(
    { permissions: t.Optional(t.Array(PermissionSchema)) },
    { title: 'apiAppPermissions' },
  ),
  getPermissionsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPermissionsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPermissionsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAllPermissionsResponse200: t.Object(
    { permissions: t.Optional(t.Array(PermissionSchema)) },
    { title: 'apiAppPermissions' },
  ),
  getAllPermissionsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAllPermissionsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getAllPermissionsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeesQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
  }),
  getPayeesResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The total number of payees in the list.',
        }),
      ),
      fundingSources: t.Optional(t.Array(PayeeSchema)),
    },
    { title: 'payees' },
  ),
  getPayeesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeDetailsParams: t.Object({
    payeeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 346748,
      description: 'The unique ID of the payee.',
    }),
  }),
  getPayeeDetailsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeDetailsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeDetailsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeTransactionsParams: t.Object({
    payeeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 346748,
      description: 'The unique ID of the payee.',
    }),
  }),
  getPayeeTransactionsResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'The total number of card transactions in the list.',
        }),
      ),
      dateRangeTo: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1547744156603,
          description: 'milisecond timestamp of date range to value.',
        }),
      ),
      transactions: t.Optional(t.Array(TransactionSchema)),
    },
    { title: 'transactionsv1' },
  ),
  getPayeeTransactionsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeTransactionsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getPayeeTransactionsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitsForMandateUuidQuery: t.Object({ mandateUuid: t.String() }),
  getDirectDebitsForMandateUuidResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of direct debits found',
        }),
      ),
      directdebits: t.Optional(t.Array(DirectDebitSchema)),
    },
    { title: 'directDebits' },
  ),
  getDirectDebitsForMandateUuidResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitsForMandateUuidResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitsForMandateUuidResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitByUuidParams: t.Object({
    directDebitUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the direct debit to retrieve.',
    }),
  }),
  getDirectDebitByUuidResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitByUuidResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitByUuidResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  rejectDirectDebitParams: t.Object({
    directDebitUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the direct debit to retrieve.',
    }),
  }),
  rejectDirectDebitResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  rejectDirectDebitResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  rejectDirectDebitResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitMandatesResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of direct debits found',
        }),
      ),
      mandates: t.Optional(t.Array(MandateSchema)),
    },
    { title: 'mandates' },
  ),
  getDirectDebitMandatesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitMandatesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDirectDebitMandatesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getMandateParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to retrieve.',
    }),
  }),
  getMandateResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getMandateResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getMandateResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  updateMandateAliasParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to update.',
    }),
  }),
  updateMandateAliasResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  updateMandateAliasResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  updateMandateAliasResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelMandateByUuidParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to cancel.',
    }),
  }),
  cancelMandateByUuidResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelMandateByUuidResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelMandateByUuidResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  activateMandateParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to activate.',
    }),
  }),
  activateMandateResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  activateMandateResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  activateMandateResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getBatchesQuery: t.Object({
    batchTypes: t.Optional(
      t.UnionEnum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'], {
        example: 'INTERNAL_TRANSFER',
        description: 'The type of the batch. Can be one of the listed enums.',
        default: undefined,
      }),
    ),
    orderBy: t.Optional(
      t.Literal('DATE', {
        example: 'DATE',
        description: 'You can order the batches by date. No other options at this time',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['DESC', 'ASC'], {
        example: 'DESC',
        description: 'You can order the batches by ascending or descending order.',
        default: undefined,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getBatchesResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
      batchRequests: t.Optional(t.Array(BatchRequestSchema)),
    },
    { title: 'batchItems' },
  ),
  getBatchesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getBatchesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getBatchesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  createBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternalTrasnferParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getItemsBatchInternalTrasnferQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getItemsBatchInternalTrasnferResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
      items: t.Optional(t.Array(BatchItemInternalTransferSchema)),
    },
    { title: 'batchItemsInternationalTransfer' },
  ),
  getItemsBatchInternalTrasnferResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternalTrasnferResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternalTrasnferResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  addInternalTransferBatchPaymentBody: t.Object(
    {
      icanFrom: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2001,
          description: 'The account ID for the fire.com account the funds are taken from',
        }),
      ),
      icanTo: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 3221,
          description: 'The account ID for the fire.com account the funds are directed to',
        }),
      ),
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description:
            'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        }),
      ),
      ref: t.Optional(
        t.String({
          example: 'Moving funds to Operating Account',
          description: 'The reference on the transaction',
        }),
      ),
    },
    { title: 'batchItemInternalTransfer' },
  ),
  addInternalTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternalTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternalTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchBankTransferParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getItemsBatchBankTransferQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getItemsBatchBankTransferResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
      items: t.Optional(t.Array(BatchItemBankTransferSchema)),
    },
    { title: 'batchItemsBankTRansfer' },
  ),
  getItemsBatchBankTransferResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchBankTransferResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchBankTransferResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addBankTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  addBankTransferBatchPaymentBody: t.Union([
    BatchItemBankTransferMode1Schema,
    BatchItemBankTransferMode2Schema,
  ]),
  addBankTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addBankTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addBankTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
    itemUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the item to remove.',
    }),
  }),
  deleteInternalTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternalTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternalTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteBankTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
    itemUuid: t.String({ description: 'The uuid of the item to remove.' }),
  }),
  deleteBankTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteBankTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteBankTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDetailsSingleBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getDetailsSingleBatchResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDetailsSingleBatchResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getDetailsSingleBatchResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  submitBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  submitBatchResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  submitBatchResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  submitBatchResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  cancelBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  cancelBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofApproversForBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getListofApproversForBatchResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofApproversForBatchResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getListofApproversForBatchResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
