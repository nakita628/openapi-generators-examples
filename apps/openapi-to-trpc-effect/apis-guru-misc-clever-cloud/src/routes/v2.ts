import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ProvidersAddonMatomoResources: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV2ProvidersAddonMatomoResourcesMatomoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ matomoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
