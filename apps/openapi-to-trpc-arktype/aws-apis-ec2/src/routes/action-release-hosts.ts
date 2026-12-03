import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DedicatedHostIdSchema } from '../components'

const t = initTRPC.create()

export const ActionReleaseHostsRouter = t.router({
  getActionReleaseHosts: t.procedure
    .input(
      type({
        HostId: type(type(DedicatedHostIdSchema).and('unknown')).array(),
        Action: "'ReleaseHosts'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReleaseHosts: t.procedure
    .input(type({ Action: "'ReleaseHosts'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
