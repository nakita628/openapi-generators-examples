import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateGiftCardRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  OrderInfoSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
  ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const giftcardsRouter = t.router({
  postGiftcards: t.procedure
    .input(CreateGiftCardRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsSearch: t.procedure
    .input(GetGiftCardusingJSONRequestSchema)
    .output(Response2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardID: t.procedure
    .input(type({ giftCardID: 'string' }))
    .output(ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactions: t.procedure
    .input(type({ giftCardID: 'string' }))
    .output(type(Response3Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      type({
        giftCardID: 'string',
        description: 'string',
        operation: 'string',
        'orderInfo?': OrderInfoSchema,
        redemptionCode: 'string',
        redemptionToken: 'string',
        requestId: 'string',
        value: 'number',
      }),
    )
    .output(Response3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(type({ giftCardID: 'string', transactionID: 'string' }))
    .output(Response5Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDAuthorization: t.procedure
    .input(type({ giftCardID: 'string', transactionID: 'string' }))
    .output(Response6Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(type({ giftCardID: 'string', transactionID: 'string' }))
    .output(type(Response7Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDCancellations: t.procedure
    .input(
      type({ giftCardID: 'string', transactionID: 'string', requestId: 'string', value: 'number' }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(type({ giftCardID: 'string', transactionID: 'string' }))
    .output(type(Response6Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardsGiftCardIDTransactionsTransactionIDSettlements: t.procedure
    .input(
      type({ giftCardID: 'string', transactionID: 'string', requestId: 'string', value: 'number' }),
    )
    .output(Response6Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
