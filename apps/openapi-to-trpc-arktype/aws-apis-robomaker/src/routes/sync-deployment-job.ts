import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SyncDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const syncDeploymentJobRouter = t.router({
  postSyncDeploymentJob: t.procedure
    .input(
      type({
        clientRequestToken: type('string')
          .and(/[a-zA-Z0-9_\-=]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        fleet: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The target fleet for the synchronization.'),
      }),
    )
    .output(SyncDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
