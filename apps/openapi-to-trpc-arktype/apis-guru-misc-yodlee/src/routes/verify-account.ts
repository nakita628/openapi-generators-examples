import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VerifyAccountResponseSchema, VerifyTransactionCriteriaSchema } from '../components'

const t = initTRPC.create()

export const verifyAccountRouter = t.router({
  postVerifyAccountProviderAccountId: t.procedure
    .input(
      type({
        providerAccountId: 'string',
        'accountId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'container?':
          "'bank' | 'creditCard' | 'investment' | 'insurance' | 'loan' | 'reward' | 'realEstate' | 'otherAssets' | 'otherLiabilities'",
        transactionCriteria: type(VerifyTransactionCriteriaSchema).array(),
      }),
    )
    .output(VerifyAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
