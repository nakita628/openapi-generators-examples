import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeFpgaImageAttributeRouter = t.router({
  getActionDescribeFpgaImageAttribute: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FpgaImageId: 'string',
        Attribute: "'description' | 'name' | 'loadPermission' | 'productCodes'",
        Action: "'DescribeFpgaImageAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeFpgaImageAttribute: t.procedure
    .input(type({ Action: "'DescribeFpgaImageAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
