import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NitroSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BrandsPid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BrandsPidFranchises: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidAncestors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidFormats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EpisodesPidGenreGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesPid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MasterBrandsMbid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mbid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionsPid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String })))
    .output(Schema.toStandardSchemaV1(NitroSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
