import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  postStarsList: t.procedure
    .input(PaginationSchema)
    .output(
      type({
        'data?': type({
          'stars?': type(StarSchema).array(),
          'documents?': type(DocumentSchema).array(),
        }),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
