import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

const t = initTRPC.create()

export const DisassociateSourceServersRouter = t.router({
  postDisassociateSourceServers: t.procedure
    .input(
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
        sourceServerIDs: type(type(SourceServerIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Source server IDs list.'),
      }),
    )
    .output(DisassociateSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
