import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OperationSchema,
  QueryjobProjectResultsSchema,
  QueryjobResultsOverviewSchema,
  QueryjobSchema,
} from '../components'

const t = initTRPC.create()

export const queryjobsRouter = t.router({
  postQueryjobs: t.procedure
    .input(
      type({
        language: 'string',
        'project-id?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('0 <= unknown[] <= 200')),
        'projects-list?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobId: t.procedure
    .input(type({ 'queryjob-id': 'string' }))
    .output(QueryjobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResults: t.procedure
    .input(
      type({
        'queryjob-id': 'string',
        'start?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
      }),
    )
    .output(QueryjobResultsOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueryjobsQueryjobIdResultsProjectId: t.procedure
    .input(
      type({
        'queryjob-id': 'string',
        'project-id': 'string',
        'start?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nofilter?': 'boolean',
      }),
    )
    .output(QueryjobProjectResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
