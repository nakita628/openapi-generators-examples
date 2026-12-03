import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreditUnitSchema } from '../components'

const t = initTRPC.create()

export const creditUnitsRouter = t.router({
  getCreditUnits: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'status?': type({
          'is?': type("'active' | 'archived'").describe(
            '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
          ),
          'in?': type("'active' | 'archived'").describe(
            '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
          ),
        }),
        'id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            credit_unit: CreditUnitSchema.describe('Resource object representing credit_unit'),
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
  postCreditUnits: t.procedure
    .output(
      type({
        credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdArchiveCommand: t.procedure
    .input(type({ 'credit-unit-id': 'string' }))
    .output(
      type({
        credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitId: t.procedure
    .input(type({ 'credit-unit-id': 'string' }))
    .output(
      type({
        credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreditUnitsCreditUnitIdReactivateCommand: t.procedure
    .input(type({ 'credit-unit-id': 'string' }))
    .output(
      type({
        credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
