import { t, type UnwrapSchema } from 'elysia'

export const V2Model = {
  getFundingAccountsV2Query: t.Object({
    payorId: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    country: t.Optional(t.String({ example: 'US' })),
    currency: t.Optional(t.String({ example: 'USD' })),
    type: t.Optional(
      t.String({
        example: 'FBO',
        description:
          'Funding account type. One of the following values: FBO, WUBS_DECOUPLED, PRIVATE',
      }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String({ pattern: '[a-zA-Z]+[:desc|:asc]', default: 'accountName:asc' })),
    sensitive: t.Optional(t.Boolean({ default: false })),
  }),
  getFundingAccountV2Params: t.Object({ fundingAccountId: t.String({ format: 'uuid' }) }),
  getFundingAccountV2Query: t.Object({ sensitive: t.Optional(t.Boolean({ default: false })) }),
  getPayorByIdV2Params: t.Object({ payorId: t.String({ format: 'uuid' }) }),
  getSourceAccountsV2Query: t.Object({
    physicalAccountName: t.Optional(t.String()),
    physicalAccountId: t.Optional(t.String({ format: 'uuid' })),
    payorId: t.Optional(t.String({ format: 'uuid' })),
    fundingAccountId: t.Optional(t.String({ format: 'uuid' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(
      t.String({ pattern: '[fundingRef|name|balance]+[:desc|:asc]', default: 'fundingRef:asc' }),
    ),
  }),
  getSourceAccountV2Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  createFundingRequestV2Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  transferFundsV2Params: t.Object({ sourceAccountId: t.String({ format: 'uuid' }) }),
  listUsersQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['BACKOFFICE', 'PAYOR', 'PAYEE'], { example: 'PAYOR', default: undefined }),
    ),
    status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED', 'PENDING'], {
        example: 'ENABLED',
        description:
          'The status of the user\nwhen the user has been invited but not yet enrolled they will have a PENDING status\n',
        default: undefined,
      }),
    ),
    entityId: t.Optional(t.String({ format: 'uuid' })),
    payeeType: t.Optional(
      t.UnionEnum(['COMPANY', 'INDIVIDUAL'], { example: 'COMPANY', default: undefined }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
    sort: t.Optional(t.String({ pattern: '[a-zA-Z]+[:desc|:asc]', default: 'email:asc' })),
  }),
  unregisterMFAForSelfHeaders: t.Object({ authorization: t.Optional(t.String()) }),
  getUserByIdV2Params: t.Object({ userId: t.String({ format: 'uuid' }) }),
  deleteUserByIdV2Params: t.Object({ userId: t.String({ format: 'uuid' }) }),
  disableUserV2Params: t.Object({ userId: t.String({ format: 'uuid' }) }),
  enableUserV2Params: t.Object({ userId: t.String({ format: 'uuid' }) }),
  unregisterMFAParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  roleUpdateParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  resendTokenParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
  unlockUserV2Params: t.Object({ userId: t.String({ format: 'uuid' }) }),
  userDetailsUpdateParams: t.Object({ userId: t.String({ format: 'uuid' }) }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
