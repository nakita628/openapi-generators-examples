import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const DisconnectFromServiceRouter = t.router({
  postDisconnectFromService: t.procedure
    .input(
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to disconnect Source Server from service by Server ID.'),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
