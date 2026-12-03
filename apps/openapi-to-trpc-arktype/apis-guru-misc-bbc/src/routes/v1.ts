import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BrandsPid: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandsPidFranchises: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPid: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidAncestors: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidFormats: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidGenreGroups: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesPid: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MasterBrandsMbid: t.procedure
    .input(type({ mbid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionsPid: t.procedure
    .input(type({ pid: 'string' }))
    .output(NitroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
