import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetVariablesResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetVariablesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetVariables: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'name?': type(StringSchema).and(type('unknown').describe('The name of the variable. ')),
      }),
    )
    .output(GetVariablesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
