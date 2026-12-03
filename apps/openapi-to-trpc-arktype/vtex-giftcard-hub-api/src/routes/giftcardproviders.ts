import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Cart2Schema, CartSchema, ClientSchema, OrderInfoSchema } from '../components'

const t = initTRPC.create()

export const giftcardprovidersRouter = t.router({
  getGiftcardproviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGiftcardprovidersGiftCardProviderID: t.procedure
    .input(
      type({
        giftCardProviderID: 'string',
        'appKey?': type('string').describe(
          'Credential provided by the merchant that VTEX will use for identification',
        ),
        'appToken?': type('string').describe(
          'Credential provided by the merchant that VTEX will use for identification',
        ),
        cancelEnabled: type('boolean').describe(
          'It says if it is possible to cancel the transaction, generated through the provider',
        ),
        oauthProvider: type('string').describe("Provider's authentication"),
        preAuthEnabled: type('boolean').describe(
          'Related to the pre-authorization that can happen on the transaction generated through the provider',
        ),
        serviceUrl: type('string').describe('URL from the provider'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGiftcardprovidersGiftCardProviderID: t.procedure
    .input(type({ giftCardProviderID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcards: t.procedure
    .input(
      type({
        giftCardProviderID: 'string',
        caption: 'string',
        emissionDate: 'string',
        expiringDate: 'string',
        multipleCredits: 'boolean',
        multipleRedemptions: 'boolean',
        profileId: 'string',
        relationName: 'string',
        restrictedToOwner: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearch: t.procedure
    .input(type({ giftCardProviderID: 'string', cart: CartSchema, client: ClientSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID: t.procedure
    .input(type({ giftCardProviderID: 'string', giftCardID: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(type({ giftCardProviderID: 'string', giftCardID: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      type({
        giftCardProviderID: 'string',
        giftCardID: 'string',
        description: 'string',
        operation: 'string',
        orderInfo: OrderInfoSchema,
        redemptionCode: 'string | null',
        redemptionToken: 'string | null',
        requestId: 'string',
        value: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: t.procedure
    .input(type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations:
    t.procedure
      .input(
        type({
          giftCardProviderID: 'string',
          giftCardID: 'string',
          tId: 'string',
          requestId: 'string',
          value: 'number',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(type({ giftCardProviderID: 'string', giftCardID: 'string', tId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      type({
        giftCardProviderID: 'string',
        giftCardID: 'string',
        tId: 'string',
        cart: Cart2Schema,
        client: ClientSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(type({ giftCardProviderID: 'string', giftCardID: 'string', transactionID: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization:
    t.procedure
      .input(type({ giftCardProviderID: 'string', giftCardID: 'string', transactionID: 'string' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderId: t.procedure
    .input(type({ giftCardProviderId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
