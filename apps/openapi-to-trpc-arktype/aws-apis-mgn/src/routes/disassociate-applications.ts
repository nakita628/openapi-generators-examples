import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const DisassociateApplicationsRouter = t.router({
  postDisassociateApplications: t.procedure
    .input(
      type({
        applicationIDs: type(type(ApplicationIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Application IDs list.'),
        waveID: type('string')
          .and(/^wave-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
          .describe('Wave ID.'),
      }),
    )
    .output(DisassociateApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
