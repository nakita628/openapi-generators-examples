import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ accountHolderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrantOffersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersGrantOfferId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ grantOfferId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrantOfferSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
