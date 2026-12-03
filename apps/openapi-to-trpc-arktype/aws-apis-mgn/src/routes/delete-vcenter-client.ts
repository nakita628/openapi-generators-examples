import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const DeleteVcenterClientRouter = t.router({
  postDeleteVcenterClient: t.procedure
    .input(
      type({
        vcenterClientID: type('string')
          .and(/^vcc-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('ID of resource to be deleted.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
