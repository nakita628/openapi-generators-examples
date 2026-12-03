import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MeterSchema } from '../components'

const t = initTRPC.create()

export const metersRouter = t.router({
  getMeters: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'name?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'sort_by?': type({
          'asc?': "'id' | 'name' | 'created_at' | 'updated_at'",
          'desc?': "'id' | 'name' | 'created_at' | 'updated_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({ meter: MeterSchema.describe('Resource object representing meter') }),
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
})
