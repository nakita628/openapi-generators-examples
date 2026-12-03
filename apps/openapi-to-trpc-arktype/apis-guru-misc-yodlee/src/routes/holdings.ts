import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  HoldingAssetClassificationListResponseSchema,
  HoldingResponseSchema,
  HoldingSecuritiesResponseSchema,
  HoldingTypeListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const holdingsRouter = t.router({
  getHoldings: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'assetClassification.classificationType?': 'string',
        'classificationValue?': 'string',
        'include?': 'string',
        'providerAccountId?': 'string',
      }),
    )
    .output(HoldingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsAssetClassificationList: t.procedure
    .output(HoldingAssetClassificationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsHoldingTypeList: t.procedure.output(HoldingTypeListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHoldingsSecurities: t.procedure
    .input(type({ 'holdingId?': 'string' }))
    .output(HoldingSecuritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
