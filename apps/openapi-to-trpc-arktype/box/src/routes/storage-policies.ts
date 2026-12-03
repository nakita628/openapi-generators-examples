import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StoragePoliciesSchema, StoragePolicySchema } from '../components'

const t = initTRPC.create()

export const storagePoliciesRouter = t.router({
  getStoragePolicies: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(StoragePoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStoragePoliciesStoragePolicyId: t.procedure
    .input(type({ storage_policy_id: 'string' }))
    .output(StoragePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
