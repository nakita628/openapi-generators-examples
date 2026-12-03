import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SigninResponseSchema, SigninSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const signinRouter = t.router({
  postSignin: t.procedure
    .input(SigninSchema)
    .output(SigninResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigninSigninId: t.procedure
    .input(type({ signinId: 'number.integer' }))
    .output(SigninSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigninSigninId: t.procedure
    .input(
      type({
        signinId: 'number.integer',
        'dt?': type('number').describe(
          'The original scan time in number of seconds since 1/1/1970 (GMT)',
        ),
        'email?': type('string').describe("The person's email"),
        'id?': type('number.integer').describe('The record id'),
        name: type('string').describe("The person's name"),
        phone: type('string').describe("The person's phone number"),
      }),
    )
    .output(UserRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigninSigninId: t.procedure.input(type({ signinId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
