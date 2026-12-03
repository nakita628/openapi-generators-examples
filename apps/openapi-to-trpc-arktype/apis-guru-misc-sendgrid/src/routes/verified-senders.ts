import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const verifiedSendersRouter = t.router({
  getVerifiedSenders: t.procedure
    .input(type({ 'limit?': 'number', 'lastSeenID?': 'number', 'id?': 'number.integer' }))
    .output(type({ 'results?': type(VerifiedSenderResponseSchemaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifiedSenders: t.procedure
    .input(VerifiedSenderRequestSchemaSchema)
    .output(VerifiedSenderResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersDomains: t.procedure
    .output(type({ results: type({ hard_failures: 'string[]', soft_failures: 'string[]' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifiedSendersResendId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersStepsCompleted: t.procedure
    .output(
      type({ 'results?': type({ 'domain_verified?': 'boolean', 'sender_verified?': 'boolean' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersVerifyToken: t.procedure.input(type({ token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteVerifiedSendersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifiedSendersId: t.procedure
    .input(
      type({
        id: 'string',
        'address?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'address2?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'city?': type('string').narrow(
          (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
        ),
        'country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        from_email: type('string.email').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'from_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        nickname: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        reply_to: type('string.email').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'reply_to_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'state?': type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
        'zip?': type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
      }),
    )
    .output(VerifiedSenderResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
