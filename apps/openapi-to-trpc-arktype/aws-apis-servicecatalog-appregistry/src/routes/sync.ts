import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SyncResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncResourceTypeResource: t.procedure
    .input(
      type({
        resourceType: "'CFN_STACK' | 'RESOURCE_TAG_VALUE'",
        resource: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(SyncResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
