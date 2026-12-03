import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeModelVersionsResultSchema,
  FloatVersionStringSchema,
  ModelIdentifierSchema,
  ModelTypeEnumSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDescribeModelVersionsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
        'modelVersionNumber?': type(FloatVersionStringSchema).and(
          type('unknown').describe('The model version number.'),
        ),
        'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
      }),
    )
    .output(DescribeModelVersionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
