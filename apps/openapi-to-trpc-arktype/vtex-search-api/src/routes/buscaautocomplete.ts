import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const buscaautocompleteRouter = t.router({
  getBuscaautocomplete: t.procedure
    .input(type({ productNameContains: 'string' }))
    .output(
      type({
        itemsReturned: type(
          type({
            criteria: type('string | null').describe('Item criteria.'),
            href: type('string').describe('Item URL.'),
            items: type({
              'imageUrl?': type('string').describe('Product image URL.'),
              'itemId?': type('string').describe('Item ID.'),
              'name?': type('string').describe('Product name.'),
              'nameComplete?': type('string').describe('Complete product name.'),
              'productId?': type('string').describe('Product ID.'),
            }).describe('Array of products.'),
            name: type('string').describe('Item name.'),
            thumb: type('string').describe('Item thumbnail.'),
            thumbUrl: type('string | null').describe('Item thumbnail URL.'),
          }),
        )
          .array()
          .describe('Autocomplete returned items.'),
      }).describe('The root schema comprises the entire JSON document.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
