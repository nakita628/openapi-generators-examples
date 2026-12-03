import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PublicTaskSeriesResponseSchema,
  PublicTaskSeriesSchema,
  StartTaskSeriesBodySchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  postCrmTaskSeries202609: t.procedure
    .input(StartTaskSeriesBodySchema)
    .output(PublicTaskSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmTaskSeries202609TaskId: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'properties?': 'string[]',
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmTaskSeries202609TaskId: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmTaskSeries202609TaskId: t.procedure
    .input(
      type({
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'properties?': type({ '[string]': 'string' }).describe(
          'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
        ),
        'series?': PublicTaskSeriesSchema,
      }),
    )
    .output(PublicTaskSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
