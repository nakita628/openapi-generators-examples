import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const distributionsRouter = t.router({
  getDistributions: t.procedure
    .input(type({ surveyId: 'string' }))
    .output(DistributionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDistributions: t.procedure.input(CreateDistributionLinksSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDistributionsDistributionIdLinks: t.procedure
    .input(type({ surveyId: 'string', DistributionId: 'string' }))
    .output(RetrieveDistributionLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
