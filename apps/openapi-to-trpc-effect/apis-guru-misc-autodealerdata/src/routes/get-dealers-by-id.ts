import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DealershipDataRespSchema } from '../components'

const t = initTRPC.create()

export const getDealersByIDRouter = t.router({
  getGetDealersByID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jwt: Schema.String, dealerID: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DealershipDataRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
