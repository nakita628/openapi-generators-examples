import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  listPayeesV3Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    watchlistStatus: t.Optional(
      t.String({
        description:
          'Current watchlist status. One of the following values: NONE, PENDING, REVIEW, PASSED, FAILED',
      }),
    ),
    disabled: t.Optional(t.Boolean()),
    onboardedStatus: t.Optional(
      t.String({
        description:
          'Payee onboarded status. One of the following values: CREATED, INVITED, REGISTERED, ONBOARDED',
      }),
    ),
    email: t.Optional(t.String({ format: 'email', example: 'bob@example.com' })),
    displayName: t.Optional(t.String({ example: 'Bob Smith' })),
    remoteId: t.Optional(t.String({ example: 'remoteId123' })),
    payeeType: t.Optional(
      t.String({ description: 'Type of Payee. One of the following values: Individual, Company' }),
    ),
    payeeCountry: t.Optional(t.String({ example: 'US' })),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 25,
        default: 25,
      }),
    ),
    sort: t.Optional(
      t.String({
        pattern: '[a-zA-Z]+[:desc|:asc]',
        example: 'displayName:asc',
        default: 'displayName:asc',
      }),
    ),
  }),
  queryBatchStatusV3Params: t.Object({ batchId: t.String({ format: 'uuid' }) }),
  listPayeeChangesV3Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    updatedSince: t.Date(),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 100,
        default: 100,
      }),
    ),
  }),
  getPayeesInvitationStatusV3Params: t.Object({
    payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
  }),
  getPayeesInvitationStatusV3Query: t.Object({
    payeeId: t.Optional(
      t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
    ),
    invitationStatus: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        default: 1,
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 25,
        default: 25,
      }),
    ),
  }),
  getPayeeByIdV3Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  getPayeeByIdV3Query: t.Object({ sensitive: t.Optional(t.Boolean()) }),
  deletePayeeByIdV3Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  resendPayeeInviteV3Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  payeeDetailsUpdateV3Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  postV3PayeesByPayeeIdRemoteIdUpdateParams: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  listPaymentsAuditV3Query: t.Object({
    payeeId: t.Optional(t.String({ format: 'uuid' })),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    payorName: t.Optional(t.String()),
    remoteId: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ],
        { default: undefined },
      ),
    ),
    sourceAccountName: t.Optional(t.String()),
    sourceAmountFrom: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sourceAmountTo: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sourceCurrency: t.Optional(t.String()),
    paymentAmountFrom: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    paymentAmountTo: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    paymentCurrency: t.Optional(t.String()),
    submittedDateFrom: t.Optional(t.Date()),
    submittedDateTo: t.Optional(t.Date()),
    paymentMemo: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
    sensitive: t.Optional(t.Boolean()),
  }),
  getPaymentDetailsV3Params: t.Object({ paymentId: t.String({ format: 'uuid' }) }),
  getPaymentDetailsV3Query: t.Object({ sensitive: t.Optional(t.Boolean()) }),
  getPayoutsForPayorV3Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    payoutMemo: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACCEPTED',
          'REJECTED',
          'SUBMITTED',
          'QUOTED',
          'INSTRUCTED',
          'COMPLETED',
          'INCOMPLETE',
          'CONFIRMED',
          'WITHDRAWN',
        ],
        { default: undefined },
      ),
    ),
    submittedDateFrom: t.Optional(t.Date()),
    submittedDateTo: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
  }),
  getPaymentsForPayout_PA_V3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  getPaymentsForPayout_PA_V3Query: t.Object({
    remoteId: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACCEPTED',
          'AWAITING_FUNDS',
          'FUNDED',
          'UNFUNDED',
          'BANK_PAYMENT_REQUESTED',
          'REJECTED',
          'ACCEPTED_BY_RAILS',
          'CONFIRMED',
          'FAILED',
          'RETURNED',
          'WITHDRAWN',
        ],
        { default: undefined },
      ),
    ),
    sourceAmountFrom: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sourceAmountTo: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    paymentAmountFrom: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    paymentAmountTo: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    submittedDateFrom: t.Optional(t.Date()),
    submittedDateTo: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
    sensitive: t.Optional(t.Boolean()),
  }),
  exportTransactionsCSVV3Query: t.Object({
    payorId: t.Optional(t.String({ format: 'uuid' })),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  getPayoutSummaryV3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  instructPayoutV3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  withdrawPayoutV3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  getPaymentsForPayoutV3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  getPaymentsForPayoutV3Query: t.Object({
    status: t.Optional(
      t.UnionEnum(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE'], { default: undefined }),
    ),
    remoteId: t.Optional(t.String()),
    payorPaymentId: t.Optional(t.String()),
    sourceAccountName: t.Optional(t.String()),
    transmissionType: t.Optional(
      t.UnionEnum(['ACH', 'SAME_DAY_ACH', 'WIRE'], { default: undefined }),
    ),
    paymentMemo: t.Optional(t.String()),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  createQuoteForPayoutV3Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  scheduleForPayoutParams: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  deschedulePayoutParams: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  getSourceAccountsV3Query: t.Object({
    physicalAccountName: t.Optional(t.String()),
    physicalAccountId: t.Optional(t.String({ format: 'uuid' })),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    fundingAccountId: t.Optional(t.String({ format: 'uuid' })),
    includeUserDeleted: t.Optional(t.String()),
    type: t.Optional(
      t.String({
        description:
          'Type of source account. One of the following values: FBO,PRIVATE,WUBS_DECOUPLED',
      }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(
      t.String({ pattern: '[fundingRef|name|balance]+[:desc|:asc]', default: 'fundingRef:asc' }),
    ),
  }),
  getSourceAccountV3Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  deleteSourceAccountV3Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  createFundingRequestV3Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  setNotificationsRequestV3Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  transferFundsV3Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
