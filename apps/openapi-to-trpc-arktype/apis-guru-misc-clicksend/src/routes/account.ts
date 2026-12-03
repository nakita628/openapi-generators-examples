import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccount: t.procedure
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
        password: type('string').describe('Your password.'),
        'private_uploads?': type('number').describe('Set the private uploads flag. 0 or 1 only.'),
        'setting_sms_hide_business_name?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        'setting_sms_hide_your_number?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        timezone: type('string').describe('Timezone.'),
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
  postAccount: t.procedure
    .input(
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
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
  getAccountUsageYearMonthType: t.procedure
    .input(type({ year: 'number', month: 'number', type: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
