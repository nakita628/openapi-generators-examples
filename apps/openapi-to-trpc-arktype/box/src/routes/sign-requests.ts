import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SignRequestCreateRequestSchema,
  SignRequestSchema,
  SignRequestsSchema,
} from '../components'

const t = initTRPC.create()

export const signRequestsRouter = t.router({
  postSignRequestsSignRequestIdCancel: t.procedure
    .input(
      type({
        sign_request_id: 'string',
        'reason?': type('string').describe('An optional reason for cancelling the sign request.'),
      }),
    )
    .output(SignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequestsSignRequestIdResend: t.procedure
    .input(type({ sign_request_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequestsSignRequestId: t.procedure
    .input(type({ sign_request_id: 'string' }))
    .output(SignRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignRequests: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'senders?': 'string[]',
        'shared_requests?': 'boolean',
      }),
    )
    .output(SignRequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignRequests: t.procedure
    .input(SignRequestCreateRequestSchema)
    .output(SignRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
