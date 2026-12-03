import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetGasPriceSchema } from '../components'

const t = initTRPC.create()

export const getGasPriceRouter = t.router({
  postGetGasPrice: t.procedure.output(Schema.toStandardSchemaV1(GetGasPriceSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
