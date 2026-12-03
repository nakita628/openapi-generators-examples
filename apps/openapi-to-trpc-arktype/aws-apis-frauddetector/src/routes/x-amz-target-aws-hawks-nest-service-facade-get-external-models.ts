import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetExternalModelsResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetExternalModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetExternalModels: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'modelEndpoint?': type(StringSchema).and(
          type('unknown').describe('The Amazon SageMaker model endpoint.'),
        ),
      }),
    )
    .output(GetExternalModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
