import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, ShareSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const sharesListRouter = t.router({
  postSharesList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'query?': type('string').describe('Filter to shared documents matching a search query'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ShareSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
