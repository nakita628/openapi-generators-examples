import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServiceTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceTemplates: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListServiceTemplatesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
