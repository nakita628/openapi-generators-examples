import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteFpgaImageRouter = t.router({
  getActionDeleteFpgaImage: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FpgaImageId: 'string',
        Action: "'DeleteFpgaImage'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFpgaImage: t.procedure
    .input(type({ Action: "'DeleteFpgaImage'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
