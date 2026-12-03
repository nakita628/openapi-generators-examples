import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetModelsResultSchema, ModelIdentifierSchema, ModelTypeEnumSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetModelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetModels: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
        'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
      }),
    )
    .output(GetModelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
