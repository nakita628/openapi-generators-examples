import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDataEventRequestSchema,
  CreateDataEventSummariesRequestSchema,
  DataEventListSchema,
  DataEventSummarySchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        filter: type(
          type(
            type(type({ user_id: 'string', '+': 'reject' })).or(
              type({ intercom_user_id: 'string', '+': 'reject' }),
            ),
          ).or(type({ email: 'string', '+': 'reject' })),
        ).or(type({ anonymous_id: 'string', '+': 'reject' })),
        type: "'user' | 'lead'",
        'per_page?': 'number.integer',
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'summary?': 'boolean',
      }),
    )
    .output(type(DataEventListSchema).or(DataEventSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure.input(CreateDataEventRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsSummaries: t.procedure.input(CreateDataEventSummariesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
