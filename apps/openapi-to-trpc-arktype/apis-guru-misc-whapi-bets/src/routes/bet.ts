import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BetPlacedResponseSchema, BetSchema } from '../components'

const t = initTRPC.create()

export const betRouter = t.router({
  postBetComplex: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'bets?': type(BetSchema).array().describe('A collection of bets'),
      }),
    )
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBetSingle: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'delayedBetId?': type('string').describe('The delayed bet identifier'),
        'freeBetId?': type('string').describe(
          'The ID number of the free bet token if used in conjunction with this bet',
        ),
        'priceDen?': type('number.integer').describe(
          'When the odds are shown in vulgar fractions this is the denominator of the fraction. For example: 2 in 5/2',
        ),
        'priceNum?': type('number.integer').describe(
          'When the odds are shown in vulgar fractions this is the numerator of the fraction. For example: 5 in 5/2',
        ),
        priceType: type('string')
          .and(/^(L|S|G)$/)
          .describe(
            'The type of price taken by the customer when the bet is made. Can be one of the following: L - Live Fixed price, S - Starting price - Horse and Greyhound racing or G - Guaranteed best price.',
          ),
        selectionId: type('string')
          .and(/^(OB_OU\d+)$/)
          .describe('The unique ID for the selection of the bet'),
        stake: type('number').describe('The amount of the stake placed on the bet'),
        type: type('string')
          .and(/^(W|E)$/)
          .describe('The type of bet placed. Can be one of the following: W - Win or E- EachWay'),
      }),
    )
    .output(BetPlacedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
