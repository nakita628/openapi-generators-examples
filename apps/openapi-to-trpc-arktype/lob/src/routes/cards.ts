import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CardDeletionSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardIdSchema,
} from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCards: t.procedure.input(CardEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure.input(type({ card_id: CardIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCardsCardId: t.procedure
    .input(
      type({
        card_id: CardIdSchema,
        'description?': CardDescriptionSchema,
        'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
        'reorder_quantity?': type('number >= 10000 & number <= 10000000').describe(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCardsCardId: t.procedure
    .input(type({ card_id: CardIdSchema }))
    .output(CardDeletionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCardsCardIdOrders: t.procedure
    .input(
      type({
        card_id: CardIdSchema,
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCardsCardIdOrders: t.procedure
    .input(
      type({
        card_id: CardIdSchema,
        quantity: type('number.integer >= 10000 & number.integer <= 10000000').describe(
          'The quantity of cards in the order (minimum 10,000).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
