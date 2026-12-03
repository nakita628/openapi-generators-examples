import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const resellerRouter = t.router({
  getReseller: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putReseller: t.procedure
    .input(
      type({
        allow_public_signups: type('number').describe('Allow public signups.'),
        colour_navigation: type('string').describe('Colour navigation.'),
        company_name: type('string').describe('Company name.'),
        default_margin: type('number').describe('Default margin.'),
        default_margin_numbers: type('number').describe('Default margin numbers.'),
        logo_url_dark: type('string').describe('Logo URL (dark)'),
        logo_url_light: type('string').describe('Logo URL (light)'),
        subdomain: type('string').describe('Subdomain.'),
        trial_balance: type('number').describe('Trial balance.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResellerAccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postResellerAccounts: t.procedure
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResellerAccountsPublic: t.procedure
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        reseller_user_id: type('number').describe('Reseller User ID.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResellerAccountsClientUserId: t.procedure
    .input(type({ client_user_id: 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResellerAccountsClientUserId: t.procedure
    .input(
      type({
        client_user_id: 'number',
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResellerTransferCredit: t.procedure
    .input(
      type({
        balance: type('number').describe('Your amount.'),
        client_user_id: type('string').describe('Your client user id.'),
        currency: type('string').describe('Your currency.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResellerSubdomain: t.procedure.input(type({ subdomain: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
