import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const barcodeRouter = t.router({
  postBarcodeDecode: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBarcodeDecodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBarcodeEncode: t.procedure
    .input(
      type({
        number: 'string',
        'barcodeformat?': 'string',
        'outputformat?': 'string',
        'widthfactor?': 'number.integer',
        'totalheight?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBarcodeEncodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
