import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphSubscribedSkuCollectionResponseSchema,
  MicrosoftGraphSubscribedSkuSchema,
} from '../components'

const t = initTRPC.create()

export const subscribedSkusRouter = t.router({
  getSubscribedSkus: t.procedure
    .input(
      type({
        '$search?': 'string',
        '$orderby?': type(
          "'id' | 'id desc' | 'appliesTo' | 'appliesTo desc' | 'capabilityStatus' | 'capabilityStatus desc' | 'consumedUnits' | 'consumedUnits desc' | 'prepaidUnits' | 'prepaidUnits desc' | 'servicePlans' | 'servicePlans desc' | 'skuId' | 'skuId desc' | 'skuPartNumber' | 'skuPartNumber desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'appliesTo' | 'capabilityStatus' | 'consumedUnits' | 'prepaidUnits' | 'servicePlans' | 'skuId' | 'skuPartNumber'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubscribedSkuCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribedSkus: t.procedure
    .input(MicrosoftGraphSubscribedSkuSchema)
    .output(MicrosoftGraphSubscribedSkuSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribedSkusSubscribedSkuId: t.procedure
    .input(
      type({
        'subscribedSku-id': 'string',
        '$select?': type(
          "'id' | 'appliesTo' | 'capabilityStatus' | 'consumedUnits' | 'prepaidUnits' | 'servicePlans' | 'skuId' | 'skuPartNumber'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphSubscribedSkuSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribedSkusSubscribedSkuId: t.procedure
    .input(type({ 'subscribedSku-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSubscribedSkusSubscribedSkuId: t.procedure
    .input(type({ 'subscribedSku-id': 'string', body: MicrosoftGraphSubscribedSkuSchema }))
    .output(MicrosoftGraphSubscribedSkuSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
