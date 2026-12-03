import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, SortingSchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesListRouter = t.router({
  postTemplatesList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'collectionId?': type('string.uuid').describe(
            'Optionally filter to a specific collection',
          ),
          'query?': type('string').describe('Search query to filter templates by title'),
        }),
      ),
    )
    .output(
      type({
        'data?': type(TemplateSchema).array(),
        'policies?': type(PolicySchema).array(),
        'pagination?': PaginationSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
