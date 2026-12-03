import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CostScenarioSchema, EstimateCostScenarioWithListPriceResponseSchema } from '../components'

const t = initTRPC.create()

export const v1betaEstimateCostScenarioRouter = t.router({
  postV1betaEstimateCostScenario: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'costScenario?': CostScenarioSchema.describe('The scenario to estimate costs for.'),
      }),
    )
    .output(EstimateCostScenarioWithListPriceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
