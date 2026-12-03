import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
  ListBuiltInIntentsResponseSchema,
  ListBuiltInSlotTypesResponseSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  postBuiltinsLocalesLocaleIdIntents: t.procedure
    .input(
      type({
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
        'sortBy?': type({
          'attribute?': type(BuiltInIntentSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can specify ascending or descending order.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of built-in intents.'),
      }),
    )
    .output(ListBuiltInIntentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuiltinsLocalesLocaleIdSlottypes: t.procedure
    .input(
      type({
        localeId: 'string',
        'maxResults?': 'string',
        'nextToken?': 'string',
        'sortBy?': type({
          'attribute?': type(BuiltInSlotTypeSortAttributeSchema).and(
            type('unknown').describe('The attribute to use to sort the list of built-in intents.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe(
              'The order to sort the list. You can choose ascending or descending.',
            ),
          ),
        }).describe('Specifies attributes for sorting a list of built-in slot types.'),
      }),
    )
    .output(ListBuiltInSlotTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
