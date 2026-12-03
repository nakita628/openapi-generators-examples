import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionsPaymentPromiseSchema } from '../components'

const t = initTRPC.create()

export const collectionsPaymentPromisesRouter = t.router({
  getCollectionsPaymentPromises: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'invoice_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'status?': type({
          'is?': type("'active' | 'fulfilled' | 'broken' | 'cancelled'").describe(
            '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
          ),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
              'Resource object representing collections_payment_promise',
            ),
          }),
        ).array(),
        'next_offset?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromises: t.procedure
    .output(
      type({
        collections_payment_promises: type(
          CollectionsPaymentPromiseSchema.describe(
            'Resource object representing collections_payment_promise',
          ),
        )
          .array()
          .describe('One `collections_payment_promise` resource for each covered invoice.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel: t.procedure
    .input(type({ 'collections-payment-promise-id': 'string' }))
    .output(
      type({
        collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
          'The updated `collections_payment_promise` resource.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(type({ 'collections-payment-promise-id': 'string' }))
    .output(
      type({
        collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
          'The updated `collections_payment_promise` resource.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(type({ 'collections-payment-promise-id': 'string' }))
    .output(
      type({
        collections_payment_promise: CollectionsPaymentPromiseSchema.describe(
          'The updated `collections_payment_promise` resource.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
