import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, KeyPairIdSchema, KeyPairNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeKeyPairsRouter = t.router({
  getActionDescribeKeyPairs: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'KeyName?': type(type(KeyPairNameSchema).and('unknown')).array(),
        'KeyPairId?': type(type(KeyPairIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'IncludePublicKey?': 'boolean',
        Action: "'DescribeKeyPairs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeKeyPairs: t.procedure
    .input(type({ Action: "'DescribeKeyPairs'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
