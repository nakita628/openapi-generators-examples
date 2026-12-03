import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CustomerSchema, VirtualBankAccountSchema } from '../components'

const t = initTRPC.create()

export const virtualBankAccountsRouter = t.router({
  postVirtualBankAccountsVirtualBankAccountIdDeleteLocal: t.procedure
    .input(type({ 'virtual-bank-account-id': 'string' }))
    .output(
      type({
        virtual_bank_account: VirtualBankAccountSchema.describe(
          'Resource object representing virtual_bank_account\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsVirtualBankAccountIdDelete: t.procedure
    .input(type({ 'virtual-bank-account-id': 'string' }))
    .output(
      type({
        virtual_bank_account: VirtualBankAccountSchema.describe(
          'Resource object representing virtual_bank_account\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccounts: t.procedure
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
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
        'updated_at?': type({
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
      }),
    )
    .output(
      type({
        list: type(
          type({
            virtual_bank_account: VirtualBankAccountSchema.describe(
              'Resource object representing virtual_bank_account',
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
  postVirtualBankAccounts: t.procedure
    .output(
      type({
        virtual_bank_account: VirtualBankAccountSchema.describe(
          'Resource object representing virtual_bank_account\n',
        ),
        'customer?': CustomerSchema.describe('Resource object representing customer\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualBankAccountsVirtualBankAccountId: t.procedure
    .input(type({ 'virtual-bank-account-id': 'string' }))
    .output(
      type({
        virtual_bank_account: VirtualBankAccountSchema.describe(
          'Resource object representing virtual_bank_account\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualBankAccountsCreateUsingPermanentToken: t.procedure
    .output(
      type({
        virtual_bank_account: VirtualBankAccountSchema.describe(
          'Resource object representing virtual_bank_account\n',
        ),
        'customer?': CustomerSchema.describe('Resource object representing customer\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
