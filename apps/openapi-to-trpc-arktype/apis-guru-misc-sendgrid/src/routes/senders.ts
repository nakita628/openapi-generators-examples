import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SenderIDSchema, SenderIdRequestSchema } from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  getSenders: t.procedure.output(type({ 'result?': type(SenderIDSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSenders: t.procedure
    .input(
      type(SenderIdRequestSchema).and(
        type({
          'from?': type({ email: 'unknown' }),
          'reply_to?': type({ email: 'unknown' }),
          nickname: 'unknown',
          address: 'unknown',
          city: 'unknown',
          country: 'unknown',
        }),
      ),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSendersSenderId: t.procedure
    .input(type({ sender_id: 'number.integer' }))
    .output(SenderIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSendersSenderId: t.procedure
    .input(type({ sender_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSendersSenderId: t.procedure
    .input(
      type({
        sender_id: 'number.integer',
        'address?': type('string').describe('The physical address of the sender identity.'),
        'address_2?': type('string').describe('Additional sender identity address information.'),
        'city?': type('string').describe('The city of the sender identity.'),
        'country?': type('string').describe('The country of the sender identity.'),
        'from?': type({
          'email?': type('string').describe(
            'The email address from which your recipient will receive emails.',
          ),
          'name?': type('string').describe(
            'The name appended to the from email field. Typically your name or company name.',
          ),
        }),
        'nickname?': type('string').describe(
          'A nickname for the sender identity. Not used for sending.',
        ),
        'reply_to?': type({
          'email?': type('string').describe(
            'The email address to which your recipient will reply.',
          ),
          'name?': type('string').describe(
            'The name appended to the reply to email field. Typically your name or company name.',
          ),
        }),
        'state?': type('string').describe('The state of the sender identity.'),
        'zip?': type('string').describe('The zipcode of the sender identity.'),
      }),
    )
    .output(SenderIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersSenderIdResendVerification: t.procedure
    .input(type({ sender_id: 'number.integer' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
