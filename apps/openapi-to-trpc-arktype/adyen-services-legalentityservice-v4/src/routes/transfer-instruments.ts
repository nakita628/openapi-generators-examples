import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BankAccountInfoSchema,
  TransferInstrumentInfoSchema,
  TransferInstrumentSchema,
} from '../components'

const t = initTRPC.create()

export const transferInstrumentsRouter = t.router({
  postTransferInstruments: t.procedure
    .input(TransferInstrumentInfoSchema)
    .output(TransferInstrumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransferInstrumentsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransferInstrumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransferInstrumentsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTransferInstrumentsId: t.procedure
    .input(
      type({
        id: 'string',
        bankAccount: BankAccountInfoSchema.describe(
          "Contains information about the legal entity's bank account.",
        ),
        legalEntityId: type('string').describe(
          'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
        ),
        type: type("'bankAccount' | 'recurringDetail'").describe(
          'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
        ),
      }),
    )
    .output(TransferInstrumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
