import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const stripeGatewayRouter = t.router({
  getStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(type({ developerId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayDeveloperDeveloperIdAccounts: t.procedure
    .input(type({ developerId: 'string', redirectUrl: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayDeveloperDeveloperIdAccountsStripeId: t.procedure
    .input(type({ developerId: 'string', stripeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStripeGatewayUserUserIdCards: t.procedure.input(type({ userId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStripeGatewayUserUserIdCards: t.procedure
    .input(type({ userId: 'string', token: 'string', 'isDefault?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(
      type({
        userId: 'string',
        cardId: 'string',
        'isDefault?': 'boolean',
        'address_city?': 'string',
        'address_country?': 'string',
        'address_line1?': 'string',
        'address_line2?': 'string',
        'address_state?': 'string',
        'address_zip?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStripeGatewayUserUserIdCardsCardId: t.procedure
    .input(type({ userId: 'string', cardId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
