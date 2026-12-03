import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const subaccountsRouter = t.router({
  getSubaccounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSubaccounts: t.procedure
    .input(
      type({
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        api_username: type('string').describe('Your new api username.'),
        email: type('string').describe('Your new email.'),
        first_name: type('string').describe('Your firstname.'),
        last_name: type('string').describe('Your lastname.'),
        password: type('string').describe('Your new password.'),
        phone_number: type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubaccountsSubaccountId: t.procedure.input(type({ subaccount_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSubaccountsSubaccountId: t.procedure
    .input(
      type({
        subaccount_id: 'number',
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        'email?': type('string').describe('Your new email.'),
        'first_name?': type('string').describe('Your firstname.'),
        'last_name?': type('string').describe('Your lastname.'),
        'password?': type('string').describe('Your new password.'),
        'phone_number?': type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubaccountsSubaccountId: t.procedure
    .input(type({ subaccount_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubaccountsSubaccountIdRegenApiKey: t.procedure
    .input(type({ subaccount_id: 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
