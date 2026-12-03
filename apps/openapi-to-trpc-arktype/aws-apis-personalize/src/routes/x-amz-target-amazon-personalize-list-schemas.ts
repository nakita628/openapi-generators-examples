import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSchemasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListSchemasRouter = t.router({
  postXAmzTargetAmazonPersonalizeListSchemas: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
