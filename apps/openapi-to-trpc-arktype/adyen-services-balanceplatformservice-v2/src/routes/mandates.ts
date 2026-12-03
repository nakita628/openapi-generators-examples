import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMandatesResponseSchema, MandateSchema } from '../components'

const t = initTRPC.create()

export const mandatesRouter = t.router({
  getMandates: t.procedure
    .input(
      type({
        'balanceAccountId?': 'string',
        'paymentInstrumentId?': 'string',
        'cursor?': 'string',
      }),
    )
    .output(ListMandatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMandatesMandateId: t.procedure
    .input(type({ mandateId: 'string' }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMandatesMandateId: t.procedure
    .input(
      type({
        mandateId: 'string',
        'paymentInstrumentId?': type('string | null').describe(
          'The unique identifier of the payment instrument linked to the mandate.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMandatesMandateIdCancel: t.procedure.input(type({ mandateId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
