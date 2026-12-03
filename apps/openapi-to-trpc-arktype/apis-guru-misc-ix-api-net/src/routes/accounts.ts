import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountRequestSchema,
  AccountSchema,
  AccountUpdateSchema,
  AddressSchema,
  BillingInformationSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'state?': 'string',
        'state__is_not?': 'string',
        'managing_account?': 'string',
        'billable?': 'number.integer',
        'external_ref?': 'string',
        'name?': 'string',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure
    .input(AccountRequestSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountsId: t.procedure
    .input(type({ id: type('string').describe(''), body: AccountUpdateSchema }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountsId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountsId: t.procedure
    .input(
      type({
        id: type('string').describe(''),
        'address?': AddressSchema,
        'billing_information?': BillingInformationSchema,
        'discoverable?': type('boolean').describe(
          'The account will be included for all members of the\nix in the list of accounts.\n\nOnly `id`, `name` and `present_in_metro_area_networks`\nare provided to other members.',
        ),
        'external_ref?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
          ),
        )
          .or('null')
          .describe('Reference field, free to use for the API user.'),
        'legal_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'),
          ),
        )
          .or('null')
          .describe(
            "Legal name of the organisation.\nOnly required when it's different from the account name.\n",
          ),
        'managing_account?': type('string | null').describe(
          'The `id` of a managing account. Can be used for creating\na customer hierachy.\n',
        ),
        'metro_area_network_presence?': type('string[]').describe(
          'Informal list of `MetroAreaNetwork` ids, indicating the\npresence to other accounts.\nThe list is maintained by the account and can be empty.\n',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('Name of the account, how it gets represented\nin e.g. a "customers list".\n'),
      }),
    )
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
