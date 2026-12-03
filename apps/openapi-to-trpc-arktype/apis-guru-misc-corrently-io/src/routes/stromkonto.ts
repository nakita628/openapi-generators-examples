import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BalanceSchema } from '../components'

const t = initTRPC.create()

export const stromkontoRouter = t.router({
  getStromkontoBalances: t.procedure
    .input(type({ 'account?': 'string' }))
    .output(type(BalanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStromkontoChoices: t.procedure
    .input(type({ 'account?': 'string' }))
    .output(type(BalanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoLogin: t.procedure
    .input(type({ 'email?': 'string' }))
    .output(
      type({
        'status?': type("'registered' | 'unregistered'").describe(
          'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoPrepareTransaction: t.procedure
    .input(
      type({
        'account?': type('string').describe('Stromkonto account address of sender'),
        'signature?': type('string').describe(
          'Signature per Stromkonto setting (might be simple email confirmation link)',
        ),
        'to?': type('string').describe('Stromkonto account address of reciever'),
        'value?': type('number.integer').describe(
          'Amount to transfer (in Watthours for electricity, or pcs for trees)',
        ),
        'variation?': "'gsb' | 'erzeugung' | 'eigenstrom' | 'co2' | 'baeume'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoRegister: t.procedure
    .input(
      type({
        'email?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'zipcode?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
