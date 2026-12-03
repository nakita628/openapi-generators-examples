import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FaxGetResponseSchema, FaxListResponseSchema, FaxSendRequestSchema } from '../components'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxFaxId: t.procedure
    .input(type({ fax_id: 'string' }))
    .output(FaxGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxFaxId: t.procedure.input(type({ fax_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxFilesFaxId: t.procedure.input(type({ fax_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxList: t.procedure
    .input(
      type({
        'page?': 'number.integer >= 1',
        'page_size?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(FaxListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxSend: t.procedure
    .input(FaxSendRequestSchema)
    .output(FaxGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
