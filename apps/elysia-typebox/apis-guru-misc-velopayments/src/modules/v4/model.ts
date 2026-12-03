import { t, type UnwrapSchema } from 'elysia'

export const V4Model = {
  listPayeesV4Query: t.Object({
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
    ofacStatus: t.Optional(
      t.String({
        description: 'OFAC status. One of the following values: PENDING, PASSED, FAILED',
      }),
    ),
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
  queryBatchStatusV4Params: t.Object({ batchId: t.String({ format: 'uuid' }) }),
  listPayeeChangesV4Query: t.Object({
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
  getPayeesInvitationStatusV4Params: t.Object({
    payorId: t.String({ format: 'uuid', example: '9ac75325-5dcd-42d5-b992-175d7e0a035e' }),
  }),
  getPayeesInvitationStatusV4Query: t.Object({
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
  getPayeeByIdV4Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  getPayeeByIdV4Query: t.Object({ sensitive: t.Optional(t.Boolean()) }),
  deletePayeeByIdV4Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  resendPayeeInviteV4Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  payeeDetailsUpdateV4Params: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  postV4PayeesByPayeeIdRemoteIdUpdateParams: t.Object({
    payeeId: t.String({ format: 'uuid', example: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9' }),
  }),
  getFundingsV4Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    sourceAccountName: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
  }),
  listPaymentsAuditV4Query: t.Object({
    payeeId: t.Optional(t.String({ format: 'uuid' })),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    payorName: t.Optional(t.String()),
    remoteId: t.Optional(t.String()),
    remoteSystemId: t.Optional(t.String()),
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
    transmissionType: t.Optional(
      t.UnionEnum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'], { default: undefined }),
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
    railsId: t.Optional(t.String()),
    scheduledForDateFrom: t.Optional(t.Date()),
    scheduledForDateTo: t.Optional(t.Date()),
    scheduleStatus: t.Optional(
      t.UnionEnum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'], { default: undefined }),
    ),
    postInstructFxStatus: t.Optional(
      t.UnionEnum(
        [
          'ANY',
          'INITIATED',
          'CANCELLED',
          'EXECUTED',
          'COMPLETED',
          'RETURNED',
          'RESUBMITTED',
          'REFUNDED',
        ],
        { default: undefined },
      ),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
    sensitive: t.Optional(t.Boolean()),
  }),
  getPaymentDetailsV4Params: t.Object({ paymentId: t.String({ format: 'uuid' }) }),
  getPaymentDetailsV4Query: t.Object({ sensitive: t.Optional(t.Boolean()) }),
  getPayoutStatsV4Query: t.Object({ payorId: t.Optional(t.String({ format: 'uuid' })) }),
  getPayoutsForPayorV4Query: t.Object({
    payorId: t.Optional(t.String({ format: 'uuid' })),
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
    fromPayorName: t.Optional(t.String()),
    scheduledForDateFrom: t.Optional(t.Date()),
    scheduledForDateTo: t.Optional(t.Date()),
    scheduleStatus: t.Optional(
      t.UnionEnum(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'], { default: undefined }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
  }),
  getPaymentsForPayoutV4Params: t.Object({ payoutId: t.String({ format: 'uuid' }) }),
  getPaymentsForPayoutV4Query: t.Object({
    remoteId: t.Optional(t.String()),
    remoteSystemId: t.Optional(t.String()),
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
    transmissionType: t.Optional(
      t.UnionEnum(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'], { default: undefined }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String()),
    sensitive: t.Optional(t.Boolean()),
  }),
  exportTransactionsCSVV4Query: t.Object({
    payorId: t.Optional(t.String({ format: 'uuid' })),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    include: t.Optional(t.UnionEnum(['payorOnly', 'payorAndDescendants'], { default: undefined })),
  }),
  listPaymentChangesV4Query: t.Object({
    payorId: t.String({ format: 'uuid' }),
    updatedSince: t.Date(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 100 })),
  }),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
