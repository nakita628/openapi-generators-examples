import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DisableImportFindingsForProductResponseSchema,
  EnableImportFindingsForProductResponseSchema,
  ListEnabledProductsForImportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const productSubscriptionsRouter = t.router({
  deleteProductSubscriptionsProductSubscriptionArn: t.procedure
    .input(type({ ProductSubscriptionArn: type('string').and(/.*\S.*/) }))
    .output(DisableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductSubscriptions: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListEnabledProductsForImportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProductSubscriptions: t.procedure
    .input(
      type({
        ProductArn: type('string')
          .and(/.*\S.*/)
          .describe('The ARN of the product to enable the integration for.'),
      }),
    )
    .output(EnableImportFindingsForProductResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
