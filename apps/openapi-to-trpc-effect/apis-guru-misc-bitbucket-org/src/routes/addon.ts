import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const addonRouter = t.router({
  putAddon: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAddon: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddonLinkers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddonLinkersLinkerKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonLinkersLinkerKeyValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddonLinkersLinkerKeyValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddonLinkersLinkerKeyValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonLinkersLinkerKeyValues: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ linker_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonLinkersLinkerKeyValuesValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ linker_key: Schema.String, value_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddonLinkersLinkerKeyValuesValueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ linker_key: Schema.String, value_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
