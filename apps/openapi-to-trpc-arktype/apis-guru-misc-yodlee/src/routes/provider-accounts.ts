import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FieldSchema,
  ProviderAccountDetailResponseSchema,
  ProviderAccountPreferencesSchema,
  ProviderAccountResponseSchema,
  ProviderAccountUserProfileResponseSchema,
  ProvidersDatasetSchema,
  UpdatedProviderAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providerAccountsRouter = t.router({
  getProviderAccounts: t.procedure
    .input(type({ 'include?': 'string', 'providerIds?': 'string' }))
    .output(ProviderAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccounts: t.procedure
    .input(
      type({
        providerAccountIds: 'string',
        'aggregationSource?': "'SYSTEM' | 'USER'",
        'consentId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Consent Id generated for the request through POST Consent.<br><br><b>Endpoints</b>:<ul><li>POST Provider Account</li><li>PUT Provider Account</li></ul>',
          ),
        'dataset?': type(ProvidersDatasetSchema).array(),
        'datasetName?': type(
          "'BASIC_AGG_DATA' | 'ADVANCE_AGG_DATA' | 'ACCT_PROFILE' | 'DOCUMENT'",
        ).array(),
        field: type(FieldSchema).array(),
        'preferences?': ProviderAccountPreferencesSchema,
      }),
    )
    .output(UpdatedProviderAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProfile: t.procedure
    .input(type({ 'providerAccountId?': 'string' }))
    .output(ProviderAccountUserProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProviderAccountsProviderAccountId: t.procedure
    .input(
      type({
        'include?': 'string',
        providerAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'requestId?': 'string',
      }),
    )
    .output(ProviderAccountDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProviderAccountsProviderAccountId: t.procedure
    .input(
      type({
        providerAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProviderAccountsProviderAccountIdPreferences: t.procedure
    .input(
      type({
        providerAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'preferences?': ProviderAccountPreferencesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
