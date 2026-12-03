import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeySchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const apiKeysListRouter = t.router({
  postApiKeysList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'userId?': type('string.uuid').describe(
            'Filter to keys belonging to this user (admin only).',
          ),
          'query?': type('string').describe('Filter to keys whose name matches this search term.'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(ApiKeySchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
