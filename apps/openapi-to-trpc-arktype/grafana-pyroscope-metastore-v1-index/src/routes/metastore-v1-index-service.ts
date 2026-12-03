import { initTRPC, TRPCError } from '@trpc/server'
import {
  MetastoreV1AddBlockRequestSchema,
  MetastoreV1AddBlockResponseSchema,
  MetastoreV1GetBlockMetadataRequestSchema,
  MetastoreV1GetBlockMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1IndexServiceRouter = t.router({
  postMetastoreV1IndexServiceAddBlock: t.procedure
    .input(MetastoreV1AddBlockRequestSchema)
    .output(MetastoreV1AddBlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1IndexServiceGetBlockMetadata: t.procedure
    .input(MetastoreV1GetBlockMetadataRequestSchema)
    .output(MetastoreV1GetBlockMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
