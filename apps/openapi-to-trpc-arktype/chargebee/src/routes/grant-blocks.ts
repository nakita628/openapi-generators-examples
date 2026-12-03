import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GrantBlockSchema } from '../components'

const t = initTRPC.create()

export const grantBlocksRouter = t.router({
  getGrantBlocks: t.procedure
    .input(
      type({
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        subscription_id: type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'unit_id?': type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'account_type?': type({
          'is?': type("'provisioned' | 'overdraft'").describe(
            '* `provisioned` - provisioned\n* `overdraft` - overdraft',
          ),
        }),
        'effective_from?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'expires_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'created_at?': type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
        'sort_by?': type({
          'asc?': "'effective_from' | 'expires_at' | 'created_at'",
          'desc?': "'effective_from' | 'expires_at' | 'created_at'",
          '+': 'delete',
        }),
      }),
    )
    .output(
      type({
        list: type(
          type({
            grant_block: GrantBlockSchema.describe('Resource object representing grant_block'),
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
})
