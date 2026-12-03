import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EstimateSchema, InvoiceSchema, UnbilledChargeSchema } from '../components'

const t = initTRPC.create()

export const unbilledChargesRouter = t.router({
  postUnbilledChargesUnbilledChargeIdDelete: t.procedure
    .input(type({ 'unbilled-charge-id': 'string' }))
    .output(
      type({
        unbilled_charge: UnbilledChargeSchema.describe(
          'Resource object representing unbilled_charge\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnbilledChargesInvoiceNowEstimate: t.procedure
    .output(type({ estimate: EstimateSchema.describe('Resource object representing estimate\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnbilledChargesInvoiceUnbilledCharges: t.procedure
    .output(
      type({
        invoices: type(InvoiceSchema.describe('Resource object representing invoice\n'))
          .array()
          .describe('Resource object representing invoice\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnbilledCharges: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'include_deleted?': 'boolean',
        'is_voided?': 'boolean',
        'subscription_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'customer_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_present?': "'true' | 'false'",
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            unbilled_charge: UnbilledChargeSchema.describe(
              'Resource object representing unbilled_charge',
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
  postUnbilledCharges: t.procedure
    .output(
      type({
        unbilled_charges: type(
          UnbilledChargeSchema.describe('Resource object representing unbilled_charge'),
        )
          .array()
          .describe('Resource object representing unbilled_charge\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
